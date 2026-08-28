import { useState } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";
import Card from "../../components/Card";
import Button from "../../components/Button";

import { analyzeProduce } from "../../services/aiService";
import { createLot } from "../../services/lotService";


export default function AddProduce() {

    // =====================================================
    // STATE
    // =====================================================

    const [text, setText] = useState("");

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [parsed, setParsed] = useState(null);

    const [confirmLoading, setConfirmLoading] = useState(false);

    const [confirmError, setConfirmError] = useState("");

    const [confirmed, setConfirmed] = useState(false);


    // =====================================================
    // EXTRACT PRODUCE DETAILS
    // =====================================================

    async function handleSubmit(e) {

        e.preventDefault();

        setError("");
        setParsed(null);
        setConfirmed(false);

        // Validate input
        if (!text.trim()) {

            setError(
                "Please enter a description of your produce."
            );

            return;
        }

        setLoading(true);

        try {

            const response = await analyzeProduce(text);

            /*
                Expected response:

                {
                    success: true,
                    data: {
                        input_text: "...",
                        lot: {
                            crop: "tomato",
                            quantity: 500,
                            unit: "kg",
                            location: "Nashik",
                            quality: "Grade A"
                        }
                    }
                }
            */

            if (
                response &&
                response.success &&
                response.data &&
                response.data.lot
            ) {

                setParsed(response.data.lot);

            } else {

                setError(
                    "Unable to process your produce. Please try again."
                );
            }

        } catch (err) {

            console.error(
                "Produce extraction error:",
                err
            );

            setError(
                "Unable to process your produce. Please try again."
            );

        } finally {

            setLoading(false);

        }
    }


    // =====================================================
    // EDIT
    // =====================================================

    function handleEdit() {

        setParsed(null);

        setConfirmed(false);

        setConfirmError("");

        // Original text remains in textarea
    }


    // =====================================================
    // CONFIRM + SAVE LOT
    // =====================================================

    async function handleConfirm() {

        if (!parsed) {
            return;
        }

        setConfirmLoading(true);

        setConfirmError("");

        try {

            /*
                TEMPORARY FARMER ID

                Replace this with the logged-in user's ID
                when authentication is implemented.
            */

            const lotData = {

                farmer_id:
                    "d2a7bec7-7f3a-434e-b59b-560373f6da4b",

                crop:
                    parsed.crop,

                quantity_kg:
                    parsed.quantity,

                harvest_date:
                    null,

                quality_grade:
                    parsed.quality,

                location_lat:
                    null,

                location_lng:
                    null,

                district:
                    parsed.location,

                photo_urls:
                    null,

                created_via:
                    "text"
            };


            console.log(
                "Sending lot data:",
                lotData
            );


            const response =
                await createLot(lotData);


            if (response && response.success) {

                setConfirmed(true);

            } else {

                setConfirmError(
                    "Unable to save your produce. Please try again."
                );
            }

        } catch (err) {

            console.error(
                "Lot creation error:",
                err
            );

            setConfirmError(
                "Unable to save your produce. Please try again."
            );

        } finally {

            setConfirmLoading(false);

        }
    }


    // =====================================================
    // UI
    // =====================================================

    return (

        <DashboardLayout title="Add Produce">

            <Card>

                {/* =================================================
                    PAGE HEADER
                ================================================= */}

                <h2>
                    Add Your Produce
                </h2>

                <p className="muted">
                    Tell us what produce you have.
                    You can describe it naturally.
                </p>


                {/* =================================================
                    INPUT FORM
                ================================================= */}

                {!parsed && !confirmed && (

                    <form
                        onSubmit={handleSubmit}
                        style={{
                            marginTop: 16
                        }}
                    >

                        <textarea

                            className="large-textarea"

                            placeholder="I have 500 kg of Grade A tomatoes from Nashik"

                            value={text}

                            onChange={(e) =>
                                setText(e.target.value)
                            }

                            rows={6}

                            style={{
                                width: "100%",
                                padding: 12,
                                borderRadius: 8,
                                border:
                                    "1px solid var(--border)",
                                resize: "vertical",
                                fontSize: 16
                            }}

                        />


                        {/* ERROR */}

                        {error && (

                            <div
                                className="error"
                                style={{
                                    color: "#d61f64",
                                    marginTop: 8
                                }}
                            >
                                {error}
                            </div>

                        )}


                        {/* BUTTON */}

                        <div
                            style={{
                                marginTop: 12
                            }}
                        >

                            <Button

                                variant="primary"

                                type="submit"

                                disabled={loading}

                            >

                                {loading
                                    ? "Processing your produce..."
                                    : "Extract Details"
                                }

                            </Button>

                        </div>

                    </form>

                )}


                {/* =================================================
                    REVIEW PRODUCE
                ================================================= */}

                {parsed && !confirmed && (

                    <div
                        style={{
                            marginTop: 16
                        }}
                    >

                        <Card>

                            <h3>
                                Review Your Produce Details
                            </h3>


                            <p className="muted">

                                These details were extracted
                                from your input. Please verify
                                them before continuing.

                            </p>


                            {/* DETAILS */}

                            <div
                                style={{
                                    marginTop: 16,
                                    display: "grid",
                                    gap: 10
                                }}
                            >

                                <div>
                                    <strong>
                                        Crop:
                                    </strong>{" "}
                                    {parsed.crop ||
                                        "Not provided"}
                                </div>


                                <div>
                                    <strong>
                                        Quantity:
                                    </strong>{" "}
                                    {parsed.quantity ??
                                        "Not provided"}
                                </div>


                                <div>
                                    <strong>
                                        Unit:
                                    </strong>{" "}
                                    {parsed.unit ||
                                        "Not provided"}
                                </div>


                                <div>
                                    <strong>
                                        Location:
                                    </strong>{" "}
                                    {parsed.location ||
                                        "Not provided"}
                                </div>


                                <div>
                                    <strong>
                                        Quality:
                                    </strong>{" "}
                                    {parsed.quality ||
                                        "Not provided"}
                                </div>

                            </div>


                            {/* CONFIRM ERROR */}

                            {confirmError && (

                                <div
                                    style={{
                                        color: "#d61f64",
                                        marginTop: 12
                                    }}
                                >
                                    {confirmError}
                                </div>

                            )}


                            {/* BUTTONS */}

                            <div
                                style={{
                                    marginTop: 16,
                                    display: "flex",
                                    gap: 10
                                }}
                            >

                                <Button

                                    variant="primary"

                                    onClick={handleConfirm}

                                    disabled={
                                        confirmLoading
                                    }

                                >

                                    {confirmLoading
                                        ? "Saving..."
                                        : "Confirm"
                                    }

                                </Button>


                                <Button

                                    variant="ghost"

                                    onClick={handleEdit}

                                    disabled={
                                        confirmLoading
                                    }

                                >
                                    Edit
                                </Button>

                            </div>

                        </Card>

                    </div>

                )}


                {/* =================================================
                    SUCCESS
                ================================================= */}

                {confirmed && (

                    <div
                        style={{
                            marginTop: 16
                        }}
                    >

                        <Card>

                            <h3>
                                Produce details confirmed!
                            </h3>


                            <p className="muted">

                                Your produce has been
                                successfully saved.

                            </p>


                            {/* SAVED DETAILS */}

                            <div
                                style={{
                                    marginTop: 16,
                                    display: "grid",
                                    gap: 10
                                }}
                            >

                                <div>
                                    <strong>
                                        Crop:
                                    </strong>{" "}
                                    {parsed?.crop}
                                </div>


                                <div>
                                    <strong>
                                        Quantity:
                                    </strong>{" "}
                                    {parsed?.quantity}{" "}
                                    {parsed?.unit}
                                </div>


                                <div>
                                    <strong>
                                        Location:
                                    </strong>{" "}
                                    {parsed?.location ||
                                        "Not provided"}
                                </div>


                                <div>
                                    <strong>
                                        Quality:
                                    </strong>{" "}
                                    {parsed?.quality ||
                                        "Not provided"}
                                </div>

                            </div>


                            {/* ORIGINAL INPUT */}

                            <div
                                style={{
                                    marginTop: 20
                                }}
                            >

                                <strong>
                                    Farmer's Input
                                </strong>

                                <p
                                    style={{
                                        marginTop: 6,
                                        padding: 12,
                                        background:
                                            "#f4f3ec",
                                        borderRadius: 8
                                    }}
                                >
                                    {text}
                                </p>

                            </div>

                        </Card>

                    </div>

                )}

            </Card>

        </DashboardLayout>
    );
}