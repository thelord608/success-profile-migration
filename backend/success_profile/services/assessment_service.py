from decimal import Decimal, ROUND_HALF_EVEN


def calculate_score_and_rating(
    leadership_score: int,
    technical_score: int,
    communication_score: int,
) -> tuple[Decimal, str]:
    """
    Calculate the Success Profile score and rating.

    This is the Python replacement for the calculation
    previously contained in frmSuccessProfiles VBA.
    """

    scores = {
        "Leadership Score": leadership_score,
        "Technical Score": technical_score,
        "Communication Score": communication_score,
    }

    for score_name, score_value in scores.items():
        if isinstance(score_value, bool) or not isinstance(
            score_value,
            int,
        ):
            raise ValueError(
                f"{score_name} must be a whole number."
            )

        if score_value < 1 or score_value > 10:
            raise ValueError(
                f"{score_name} must be between 1 and 10."
            )

    unrounded_average = (
        Decimal(leadership_score)
        + Decimal(technical_score)
        + Decimal(communication_score)
    ) / Decimal("3")

    rounded_average = unrounded_average.quantize(
        Decimal("0.01"),
        rounding=ROUND_HALF_EVEN,
    )

    if unrounded_average >= Decimal("8"):
        rating = "Excellent"
    elif unrounded_average >= Decimal("6"):
        rating = "Strong"
    elif unrounded_average >= Decimal("4"):
        rating = "Average"
    else:
        rating = "Needs Improvement"

    return rounded_average, rating