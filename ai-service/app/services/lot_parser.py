import re


# ============================================================
# CROP LIST
# ============================================================

CROPS = [
    "tomato",
    "tomatoes",
    "onion",
    "onions",
    "potato",
    "potatoes",
    "wheat",
    "rice",
    "paddy",
    "maize",
    "corn",
    "sugarcane",
    "cotton",
    "soybean",
    "soyabean",
    "groundnut",
    "peanut",
    "banana",
    "mango",
    "grapes",
    "grape",
    "apple",
    "orange",
    "chilli",
    "chili",
    "turmeric",
    "ginger",
    "garlic",
    "cabbage",
    "cauliflower",
    "carrot",
    "peas",
    "brinjal",
    "eggplant",
    "okra",
    "ladyfinger"
]


# ============================================================
# UNIT NORMALIZATION
# ============================================================

UNIT_MAP = {
    "kg": "kg",
    "kgs": "kg",
    "kilogram": "kg",
    "kilograms": "kg",

    "quintal": "quintal",
    "quintals": "quintal",
    "qtl": "quintal",

    "ton": "tonne",
    "tons": "tonne",
    "tonne": "tonne",
    "tonnes": "tonne",

    "dozen": "dozen",
    "dozens": "dozen",

    "gram": "gram",
    "grams": "gram",
    "g": "gram"
}


# ============================================================
# QUALITY KEYWORDS
# ============================================================

QUALITY_KEYWORDS = [
    "grade a",
    "grade b",
    "grade c",
    "premium",
    "good quality",
    "high quality",
    "low quality",
    "medium quality",
    "excellent quality",
    "poor quality",
    "organic",
    "fresh",
    "standard quality"
]


# ============================================================
# COMMON LOCATION WORDS
# ============================================================

LOCATION_PREPOSITIONS = [
    "from",
    "in",
    "at",
    "near",
    "located in",
    "stored in"
]


# ============================================================
# CROP NORMALIZATION
# ============================================================

def normalize_crop(crop):
    crop = crop.lower().strip()

    aliases = {
        "tomatoes": "tomato",
        "onions": "onion",
        "potatoes": "potato",
        "paddy": "rice",
        "corn": "maize",
        "soyabean": "soybean",
        "peanut": "groundnut",
        "grapes": "grape",
        "chili": "chilli",
        "ladyfinger": "okra",
        "eggplant": "brinjal"
    }

    return aliases.get(crop, crop)


# ============================================================
# EXTRACT CROP
# ============================================================

def extract_crop(text):

    text_lower = text.lower()

    # Check longer crop names first
    sorted_crops = sorted(
        CROPS,
        key=len,
        reverse=True
    )

    for crop in sorted_crops:

        pattern = r"\b" + re.escape(crop) + r"\b"

        if re.search(pattern, text_lower):

            return normalize_crop(crop)

    return None


# ============================================================
# EXTRACT QUANTITY + UNIT
# ============================================================

def extract_quantity(text):

    pattern = r"""
        (?P<quantity>\d+(?:\.\d+)?)
        \s*
        (?P<unit>
            kg|kgs|kilogram|kilograms|
            quintal|quintals|qtl|
            ton|tons|tonne|tonnes|
            dozen|dozens|
            gram|grams|g
        )
    """

    match = re.search(
        pattern,
        text,
        re.IGNORECASE | re.VERBOSE
    )

    if not match:
        return None, None

    quantity = float(match.group("quantity"))

    if quantity.is_integer():
        quantity = int(quantity)

    unit = match.group("unit").lower()

    unit = UNIT_MAP.get(unit, unit)

    return quantity, unit


# ============================================================
# EXTRACT QUALITY
# ============================================================

def extract_quality(text):

    text_lower = text.lower()

    # First check exact known phrases
    for quality in QUALITY_KEYWORDS:

        if quality in text_lower:

            return quality.title()

    # Handle patterns like:
    # "quality is excellent"
    # "quality: grade A"
    # "quality grade A"

    patterns = [
        r"quality\s*(?:is|:)?\s*(grade\s*[abc])",
        r"quality\s*(?:is|:)?\s*(excellent|good|poor|premium|fresh)",
        r"(grade\s*[abc])\s*quality"
    ]

    for pattern in patterns:

        match = re.search(
            pattern,
            text,
            re.IGNORECASE
        )

        if match:
            return match.group(1).strip().title()

    return None


# ============================================================
# EXTRACT LOCATION
# ============================================================

def extract_location(text):

    # Examples:
    # from Nashik
    # in Pune
    # at Mumbai
    # near Nashik

    pattern = (
        r"\b(?:from|in|at|near|located in|stored in)"
        r"\s+([A-Za-z]+(?:\s+[A-Za-z]+){0,2})"
    )

    matches = re.findall(
        pattern,
        text,
        re.IGNORECASE
    )

    if not matches:
        return None

    # Remove trailing words that are clearly not location
    stop_words = {
        "with",
        "quality",
        "grade",
        "and",
        "having",
        "which",
        "that",
        "is"
    }

    location = matches[-1].strip()

    words = location.split()

    cleaned_words = []

    for word in words:

        if word.lower() in stop_words:
            break

        cleaned_words.append(word)

    if not cleaned_words:
        return None

    location = " ".join(cleaned_words)

    return location.title()


# ============================================================
# MAIN PARSER
# ============================================================

def parse_lot_text(text):

    if not text or not text.strip():

        raise ValueError(
            "Farmer text cannot be empty"
        )

    crop = extract_crop(text)

    quantity, unit = extract_quantity(text)

    location = extract_location(text)

    quality = extract_quality(text)

    return {
        "crop": crop,
        "quantity": quantity,
        "unit": unit,
        "location": location,
        "quality": quality
    }