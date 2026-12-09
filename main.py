#!/usr/bin/env python3
"""A dog's one-line Yelp review: the floor, reviewed as a restaurant.

Prints exactly one line: five stars, the dog logic up front (snacks
first, no waiting, no judgment), and a last line that lands.
"""

REVIEW = (
    "\u2605\u2605\u2605\u2605\u2605 The floor: dropped cheese, mystery crumbs, "
    "and one grape everyone screamed about \u2014 no menu, no waiting, "
    "no judgment, dinner just appears like magic. "
    "Best restaurant in the house."
)


def main() -> None:
    print(REVIEW)


if __name__ == "__main__":
    main()
