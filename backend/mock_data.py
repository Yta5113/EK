mock_flights = [
    {
        "flight_number": "EK203",
        "origin": "DXB",
        "destination": "JFK",
        "departure_time": "02:50",
        "arrival_time": "08:50",
        "gate": "B14",
        "status": "On Time",
        "aircraft": "Airbus A380",
        "crew": "Assigned",
    },
    {
        "flight_number": "EK401",
        "origin": "SYD",
        "destination": "DXB",
        "departure_time": "21:45",
        "arrival_time": "05:15",
        "gate": "A7",
        "status": "Delayed",
        "aircraft": "Boeing 777",
        "crew": "Pending",
    },
    {
        "flight_number": "EK17",
        "origin": "DXB",
        "destination": "MAN",
        "departure_time": "07:25",
        "arrival_time": "12:00",
        "gate": "C22",
        "status": "Boarding",
        "aircraft": "Airbus A380",
        "crew": "Assigned",
    },
]

mock_flight_options = [
    {
        "flightNumber": "EK203",
        "departTime": "02:50",
        "arriveTime": "08:50",
        "duration": "14 hours 00 minutes",
        "aircraft": "Airbus A380",
        "availableSeats": 4,
        "capacity": {"F": 14, "J": 76, "Y": 427},
        "seats": {"F": "-", "J": 3, "Y": 4},
    },
    {
        "flightNumber": "EK205",
        "departTime": "09:45",
        "arriveTime": "15:20",
        "duration": "14 hours 35 minutes",
        "aircraft": "Boeing 777",
        "availableSeats": 0,
        "capacity": {"F": 8, "J": 42, "Y": 310},
        "seats": {"F": "-", "J": 0, "Y": 0},
    },
    {
        "flightNumber": "EK207",
        "departTime": "14:30",
        "arriveTime": "20:10",
        "duration": "14 hours 40 minutes",
        "aircraft": "Airbus A380",
        "availableSeats": 9,
        "capacity": {"F": 14, "J": 76, "Y": 399},
        "seats": {"F": "-", "J": 2, "Y": 9},
    },
]

staff_travel_chunks = [
    {
        "id": "staff_travel_benefit_types",
        "title": "Types of Staff Travel Benefits",
        "section": "Section 5.1",
        "page": 5,
        "source_reference": "Staff Travel Manual, Section 5.1, Page 5",
        "keywords": [
            "ticket types",
            "types of tickets",
            "staff travel benefits",
            "contractual tickets",
            "concessional tickets",
            "duty travel tickets",
            "compassionate tickets",
        ],
        "exact_text": (
            "The Staff Travel benefits package consists of four elements: contractual tickets, "
            "concessional tickets, duty travel tickets, and compassionate tickets."
        ),
    },

    # -------------------------
    # ALT / Annual Leave Tickets
    # -------------------------
    {
        "id": "alt_definition",
        "title": "Annual Leave Tickets ALT",
        "section": "Section 7.6.1",
        "page": 12,
        "source_reference": "Staff Travel Manual, Section 7.6.1, Page 12",
        "keywords": [
            "alt",
            "annual leave ticket",
            "annual leave tickets",
            "leave ticket",
            "what is alt",
            "what are annual leave tickets",
        ],
        "exact_text": (
            "ALTs are provided once every 12 months or every 18 months depending on the employee's "
            "job grade and Contract of Employment."
        ),
    },
    {
        "id": "alt_first_six_months_rule",
        "title": "ALT First Six Months Rule",
        "section": "Section 7.6.4",
        "page": 12,
        "source_reference": "Staff Travel Manual, Section 7.6.4, Page 12",
        "keywords": [
            "alt first 6 months",
            "alt first six months",
            "use alt in first 6 months",
            "use annual leave ticket in first 6 months",
            "can i use alt early",
        ],
        "exact_text": (
            "ALTs may not be applied for or used within the first 6 months of service, unless "
            "authorised for operational or compassionate reasons."
        ),
    },
    {
        "id": "alt_balance_limit",
        "title": "ALT Balance Limit",
        "section": "Section 7.6.7",
        "page": 12,
        "source_reference": "Staff Travel Manual, Section 7.6.7, Page 12",
        "keywords": [
            "alt balance",
            "maximum alt",
            "maximum alt balance",
            "3 alt",
            "three alt",
            "alt limit",
        ],
        "exact_text": (
            "Effective 1st April 2024, a maximum of 3 ALTs can be in the ALT balance at any given time "
            "for the employee and each eligible dependant."
        ),
    },
    {
        "id": "alt_validity",
        "title": "ALT Validity",
        "section": "Appendix 2",
        "page": 46,
        "source_reference": "Staff Travel Manual, Appendix 2, Page 46",
        "keywords": [
            "alt validity",
            "annual leave ticket validity",
            "how long is alt valid",
            "alt valid",
            "alt expiry",
        ],
        "exact_text": (
            "ALT (EK) tickets can be availed after 6 months of service and are valid for 12 months "
            "from the date of issue. At end of service, validity is 6 months from LDS."
        ),
    },

    # -------------------------
    # CAT A
    # -------------------------
    {
        "id": "cat_a_definition",
        "title": "Category A Tickets CAT A",
        "section": "Sections 8.3.1 to 8.3.4",
        "page": 19,
        "source_reference": "Staff Travel Manual, Sections 8.3.1 to 8.3.4, Page 19",
        "keywords": [
            "cat a",
            "category a",
            "what is cat a",
            "subload",
            "standby",
            "lowest fare",
            "space available",
        ],
        "exact_text": (
            "CAT A tickets are the lowest fare concessional tickets. Travel is not confirmed and seats "
            "cannot be booked on this ticket category. Travel is subject to availability of seats at flight closing."
        ),
    },
    {
        "id": "cat_a_validity",
        "title": "CAT A Validity",
        "section": "Appendix 2",
        "page": 46,
        "source_reference": "Staff Travel Manual, Appendix 2, Page 46",
        "keywords": [
            "cat a validity",
            "validity of cat a",
            "cat a valid",
            "how long is cat a valid",
            "cat a expiry",
        ],
        "exact_text": (
            "CAT A tickets can be availed from DOJ and are valid for 12 months from the date of issue. "
            "At end of service, validity is until the expiry date on the ticket."
        ),
    },

    # -------------------------
    # CAT C
    # -------------------------
    {
        "id": "cat_c_definition",
        "title": "Category C Tickets CAT C",
        "section": "Sections 8.4.1 to 8.4.2",
        "page": 20,
        "source_reference": "Staff Travel Manual, Sections 8.4.1 to 8.4.2, Page 20",
        "keywords": [
            "cat c",
            "category c",
            "what is cat c",
            "firm ticket",
            "confirmed seat",
            "confirmed booking",
        ],
        "exact_text": (
            "CAT C tickets have a higher fare than CAT A tickets because employees can purchase a confirmed "
            "seat, subject to availability. CAT C tickets are intended to be used as booked."
        ),
    },
    {
        "id": "cat_c_validity",
        "title": "CAT C Validity",
        "section": "Appendix 2",
        "page": 46,
        "source_reference": "Staff Travel Manual, Appendix 2, Page 46",
        "keywords": [
            "cat c validity",
            "validity of cat c",
            "cat c valid",
            "how long is cat c valid",
            "cat c expiry",
        ],
        "exact_text": (
            "CAT C tickets can be availed from DOJ and are valid for 12 months from the date of issue."
        ),
    },
    {
        "id": "cat_c_waitlist_codes",
        "title": "CAT C Waitlist Codes",
        "section": "Appendix 3",
        "page": 47,
        "source_reference": "Staff Travel Manual, Appendix 3, Page 47",
        "keywords": [
            "cat c waitlist",
            "cat c waitlist code",
            "cat c code",
            "16f21",
            "16j21",
            "16y21",
            "waitlist code",
        ],
        "exact_text": (
            "Concessional CAT C Waitlist codes are 16F21 for F Class, 16J21 for J Class, and 16Y21 for Y Class."
        ),
    },

    # -------------------------
    # CAT C Wider Eligibility
    # -------------------------
    {
        "id": "cat_c_we_definition",
        "title": "Category C Wider Eligibility Tickets",
        "section": "Sections 8.5.1 to 8.5.7",
        "page": 20,
        "source_reference": "Staff Travel Manual, Sections 8.5.1 to 8.5.7, Page 20",
        "keywords": [
            "cat c we",
            "category c wider",
            "wider eligibility",
            "wider family",
            "registered wider family",
        ],
        "exact_text": (
            "Each employee receives a limited number of CAT C Wider Eligibility tickets per year to purchase "
            "for registered wider family members, subject to availability. These tickets are issued with confirmed seat bookings."
        ),
    },
    {
        "id": "cat_c_we_validity",
        "title": "CAT C WE Validity",
        "section": "Sections 8.5.4 and Appendix 2",
        "page": 20,
        "source_reference": "Staff Travel Manual, Section 8.5.4, Page 20 and Appendix 2, Page 46",
        "keywords": [
            "cat c we validity",
            "validity of cat c we",
            "cat c wider validity",
            "cat c we valid",
            "3 months cat c we",
        ],
        "exact_text": (
            "CAT C WE tickets can be booked up to 3 months in advance, and the entire journey must be completed "
            "within the 3 month validity period."
        ),
    },
    {
        "id": "cat_c_we_go_show",
        "title": "CAT C WE Go-show Policy",
        "section": "Section 8.5.7",
        "page": 20,
        "source_reference": "Staff Travel Manual, Section 8.5.7, Page 20",
        "keywords": [
            "cat c we go show",
            "go-show cat c we",
            "go show cat c we",
            "cat c wider go show",
        ],
        "exact_text": (
            "Go-show on CAT C WE tickets is not permitted. A passenger will not be accepted at check-in without a confirmed booking."
        ),
    },

    # -------------------------
    # Friends tickets
    # -------------------------
    {
        "id": "friends_tickets_definition",
        "title": "Friends Tickets",
        "section": "Sections 8.6.1 to 8.6.3",
        "page": 20,
        "source_reference": "Staff Travel Manual, Sections 8.6.1 to 8.6.3, Pages 20-21",
        "keywords": [
            "friends ticket",
            "friends tickets",
            "what are friends tickets",
            "friend ticket",
            "other relatives",
        ],
        "exact_text": (
            "Friends tickets are firm concessional tickets for registered friends and other relatives who are "
            "Friends tickets are limited to a total of 10 tickets per employee per calendar year."
            "not eligible for other staff travel tickets. They are issued in Economy class only for all grades."
        ),
    },
    {
        "id": "friends_ticket_limit",
        "title": "Friends Ticket Limit",
        "section": "Appendix 1",
        "page": 45,
        "source_reference": "Staff Travel Manual, Appendix 1, Page 45",
        "keywords": [
            "friends limit",
            "how many friends tickets",
            "10 friends tickets",
            "friends tickets per year",
            "friends calendar year",
        ],
        "exact_text": (
            "Friends tickets are limited to a total of 10 tickets per employee per calendar year."
        ),
    },
    {
        "id": "friends_ticket_validity",
        "title": "Friends Ticket Validity",
        "section": "Section 8.6.5 and Appendix 2",
        "page": 21,
        "source_reference": "Staff Travel Manual, Section 8.6.5, Page 21 and Appendix 2, Page 46",
        "keywords": [
            "friends ticket validity",
            "friends validity",
            "validity of friends tickets",
            "how long are friends tickets valid",
            "friends ticket valid",
        ],
        "exact_text": (
            "Friends tickets can be booked up to 3 months in advance, and the entire journey must be completed "
            "within the 3 month validity period."
        ),
    },
    {
        "id": "friends_ticket_go_show",
        "title": "Friends Ticket Go-show Policy",
        "section": "Section 8.6.8",
        "page": 21,
        "source_reference": "Staff Travel Manual, Section 8.6.8, Page 21",
        "keywords": [
            "friends go show",
            "go-show friends",
            "go show friends ticket",
            "friends ticket go-show",
        ],
        "exact_text": (
            "Go-show on Friends tickets is not permitted. A passenger will not be accepted at check-in without a confirmed booking."
        ),
    },

    # -------------------------
    # SRC
    # -------------------------
    {
        "id": "src_definition",
        "title": "Service Related Concessions SRC",
        "section": "Sections 9.5 to 9.7.1",
        "page": 24,
        "source_reference": "Staff Travel Manual, Sections 9.5 to 9.7.1, Page 24",
        "keywords": [
            "src",
            "what is src",
            "service related concession",
            "service related concessions",
            "tickets earned with service",
            "earned with service",
        ],
        "exact_text": (
            "Service Related Concessions, also known as SRCs, are tickets earned with service. Employees are "
            "eligible for SRC tickets on completion of 3 years of continuous service."
        ),
    },
    {
        "id": "src_who_can_use",
        "title": "Who Can Use SRC",
        "section": "Section 9.7.5",
        "page": 25,
        "source_reference": "Staff Travel Manual, Section 9.7.5, Page 25",
        "keywords": [
            "who can use src",
            "src use",
            "src eligible",
            "src spouse",
            "src children",
            "src near relatives",
        ],
        "exact_text": (
            "SRC can be used for the employee, spouse, children irrespective of age, and eligible near relatives."
        ),
    },
    {
        "id": "src_carry_forward",
        "title": "SRC Carry Forward",
        "section": "Section 9.7.7",
        "page": 25,
        "source_reference": "Staff Travel Manual, Section 9.7.7, Page 25",
        "keywords": [
            "src carry forward",
            "can src be carried forward",
            "src accumulated",
            "src not issued",
            "src balance",
        ],
        "exact_text": (
            "SRCs not issued in the ticket cycle that they become available can be carried forward into subsequent ticket cycles."
        ),
    },
    {
        "id": "src_validity",
        "title": "SRC Validity",
        "section": "Appendix 2",
        "page": 46,
        "source_reference": "Staff Travel Manual, Appendix 2, Page 46",
        "keywords": [
            "src validity",
            "validity of src",
            "src valid",
            "how long is src valid",
            "src expiry",
        ],
        "exact_text": (
            "SRC tickets can be availed after 3 years of service and are valid for 12 months from the date of issue."
        ),
    },

    # -------------------------
    # General concessional policies
    # -------------------------
    {
        "id": "cat_a_cat_c_same_flight_policy",
        "title": "CAT A and CAT C Same Flight Policy",
        "section": "Section 8.9.7",
        "page": 23,
        "source_reference": "Staff Travel Manual, Section 8.9.7, Page 23",
        "keywords": [
            "cat a and cat c",
            "same flight",
            "cat a cat c same flight",
            "book cat a and cat c",
            "misuse",
        ],
        "exact_text": (
            "CAT A and CAT C tickets should not be booked for the same flight. This is considered misuse of the benefit."
        ),
    },
    {
        "id": "concessional_refund_quota_policy",
        "title": "Concessional Refund and Quota Policy",
        "section": "Section 8.9.8",
        "page": 23,
        "source_reference": "Staff Travel Manual, Section 8.9.8, Page 23",
        "keywords": [
            "refund quota",
            "credited back",
            "annual quota",
            "unused cat a",
            "unused friends ticket",
            "fully refunded",
        ],
        "exact_text": (
            "Completely unused and fully refunded CAT A, CAT C WE, and Friends tickets will be credited back "
            "to the annual calendar year quota."
        ),
    },

    # -------------------------
    # Appendix 1 - Eligible Family
    # -------------------------
    {
        "id": "eligible_dependants",
        "title": "Eligible Dependants",
        "section": "Appendix 1",
        "page": 45,
        "source_reference": "Staff Travel Manual, Appendix 1, Page 45",
        "keywords": [
            "eligible dependants",
            "eligible family",
            "spouse",
            "children below age 23",
            "dependant step child",
            "who are eligible dependants",
        ],
        "exact_text": (
            "Eligible dependants include spouse, children below age 23, and dependant step-child below age 23."
        ),
    },
    {
        "id": "near_relatives",
        "title": "Near Relatives",
        "section": "Appendix 1",
        "page": 45,
        "source_reference": "Staff Travel Manual, Appendix 1, Page 45",
        "keywords": [
            "near relatives",
            "near relative",
            "who are near relatives",
            "parents",
            "siblings",
            "brother",
            "sister",
            "mother",
            "father",
            "parents in law",
        ],
        "exact_text": (
            "Near relatives include children aged 23+, dependant step-child aged 23+, non-dependant step-child, "
            "father or step/adoptive father of employee, mother or step/adoptive mother of employee, father or "
            "step/adoptive father of spouse, mother or step/adoptive mother of spouse, brother, sister, and household staff."
        ),
    },
    {
        "id": "near_relatives_ticket_limit",
        "title": "Near Relatives Ticket Limit",
        "section": "Appendix 1",
        "page": 45,
        "source_reference": "Staff Travel Manual, Appendix 1, Page 45",
        "keywords": [
            "near relatives ticket limit",
            "near relative cat a",
            "near relatives cat c",
            "2 cat a near relatives",
            "unlimited cat c near relatives",
        ],
        "exact_text": (
            "Near relatives receive 2 CAT A tickets per year per eligible near relative, unlimited CAT C, and unlimited CAT 99."
        ),
    },
    {
        "id": "wider_relatives",
        "title": "Wider Relatives",
        "section": "Appendix 1",
        "page": 45,
        "source_reference": "Staff Travel Manual, Appendix 1, Page 45",
        "keywords": [
            "wider relatives",
            "wider family",
            "who are wider relatives",
            "grandparent",
            "grandchildren",
            "nephew",
            "niece",
            "uncle",
            "aunt",
            "cousin",
        ],
        "exact_text": (
            "Wider relatives for CAT C WE include grandparents, grandchildren, son-in-law, daughter-in-law, "
            "brother-in-law, sister-in-law, step brother, step sister, nephew, niece, uncle, aunt, cousin, "
            "and other listed wider relatives."
        ),
    },
    {
        "id": "wider_relatives_ticket_limit",
        "title": "Wider Relatives Ticket Limit",
        "section": "Appendix 1",
        "page": 45,
        "source_reference": "Staff Travel Manual, Appendix 1, Page 45",
        "keywords": [
            "wider relatives ticket limit",
            "wider family ticket limit",
            "15 cat c we",
            "cat c we limit",
            "wider relatives cat c we",
        ],
        "exact_text": (
            "Wider relatives are eligible for CAT C WE only, with a total of 15 CAT C WE tickets per employee per year."
        ),
    },

    # -------------------------
    # Appendix 2 - Other ticket validity / class
    # -------------------------
    {
        "id": "oal_validity",
        "title": "OAL Validity",
        "section": "Appendix 2",
        "page": 46,
        "source_reference": "Staff Travel Manual, Appendix 2, Page 46",
        "keywords": [
            "oal",
            "other airline",
            "other airlines",
            "oal validity",
            "oal class",
            "economy only",
        ],
        "exact_text": (
            "OAL tickets can be availed after 6 months. Their validity is as stated on the ticket, and class of travel is Economy."
        ),
    },
    {
        "id": "friends_ticket_class",
        "title": "Friends Ticket Class of Travel",
        "section": "Appendix 2",
        "page": 46,
        "source_reference": "Staff Travel Manual, Appendix 2, Page 46",
        "keywords": [
            "friends class",
            "friends ticket class",
            "friends economy",
            "friends ticket economy",
            "friends restricted to y",
        ],
        "exact_text": (
            "Friends tickets are restricted to Y class, which means Economy class."
        ),
    },
    {
        "id": "cat_c_we_class",
        "title": "CAT C WE Class of Travel",
        "section": "Appendix 2",
        "page": 46,
        "source_reference": "Staff Travel Manual, Appendix 2, Page 46",
        "keywords": [
            "cat c we class",
            "cat c wider class",
            "cat c we economy",
            "cat c we business",
            "restricted to y or j",
        ],
        "exact_text": (
            "CAT C WE tickets are restricted to Y or J class."
        ),
    },

    # -------------------------
    # Appendix 3 - Onload / Cabin Codes
    # -------------------------
    {
        "id": "annual_leave_onload_codes",
        "title": "Annual Leave Onload Codes",
        "section": "Appendix 3",
        "page": 47,
        "source_reference": "Staff Travel Manual, Appendix 3, Page 47",
        "keywords": [
            "annual leave onload code",
            "annual leave cabin code",
            "07y08",
            "07j08",
            "07j07",
            "07f07",
            "02f01",
        ],
        "exact_text": (
            "Annual Leave onload/cabin codes include 02F01, 07F07, 07J07, 07J08, and 07Y08 depending on grade and eligibility."
        ),
    },
    {
        "id": "src_free_firm_codes",
        "title": "SRC Free Firm Codes",
        "section": "Appendix 3",
        "page": 47,
        "source_reference": "Staff Travel Manual, Appendix 3, Page 47",
        "keywords": [
            "src free firm",
            "src firm code",
            "14f18",
            "14j18",
            "14y18",
            "aht code",
        ],
        "exact_text": (
            "SRC Free Firm and AHT onload/cabin codes are 14F18, 14J18, and 14Y18 depending on grade and eligibility."
        ),
    },
    {
        "id": "cat_a_subload_codes",
        "title": "CAT A Subload Codes",
        "section": "Appendix 3",
        "page": 47,
        "source_reference": "Staff Travel Manual, Appendix 3, Page 47",
        "keywords": [
            "cat a subload code",
            "cat a code",
            "subload code",
            "32f21",
            "32j21",
            "32y21",
        ],
        "exact_text": (
            "Concessional CAT A Subload uses 32F21, 32J21, and 32Y21 depending on the ticket class purchased."
        ),
    },
    {
        "id": "code_32j21",
        "title": "Code 32J21",
        "section": "Appendix 3",
        "page": 47,
        "source_reference": "Staff Travel Manual, Appendix 3, Page 47",
        "keywords": [
            "32j21",
            "what is 32j21",
            "code 32j21",
        ],
        "exact_text": (
            "32J21 is used for CAT A Subload or SRC Free Subload travel in J class, depending on the ticket type and eligibility."
        ),
    },
    {
        "id": "code_32f21",
        "title": "Code 32F21",
        "section": "Appendix 3",
        "page": 47,
        "source_reference": "Staff Travel Manual, Appendix 3, Page 47",
        "keywords": [
            "32f21",
            "what is 32f21",
            "code 32f21",
        ],
        "exact_text": (
            "32F21 is used for CAT A Subload or SRC Free Subload travel in F class, depending on the ticket type and eligibility."
        ),
    },
    {
        "id": "code_32y21",
        "title": "Code 32Y21",
        "section": "Appendix 3",
        "page": 47,
        "source_reference": "Staff Travel Manual, Appendix 3, Page 47",
        "keywords": [
            "32y21",
            "what is 32y21",
            "code 32y21",
        ],
        "exact_text": (
            "32Y21 is used for CAT A Subload or SRC Free Subload travel in Y class, depending on the ticket type and eligibility."
        ),
    },
    {
        "id": "duty_travel_codes",
        "title": "Duty Travel Codes",
        "section": "Appendix 3",
        "page": 47,
        "source_reference": "Staff Travel Manual, Appendix 3, Page 47",
        "keywords": [
            "duty travel code",
            "duty travel onload code",
            "positioning crew code",
            "03f03",
            "03j04",
            "03j05",
            "03j06",
        ],
        "exact_text": (
            "Duty Travel positioning crew codes include 03F03, 03J04, 03J05, and 03J06 depending on grade."
        ),
    },
]