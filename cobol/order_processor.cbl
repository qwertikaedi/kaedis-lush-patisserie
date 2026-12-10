
       IDENTIFICATION DIVISION.
       PROGRAM-ID. ORDER-PROCESSOR.

       ENVIRONMENT DIVISION.

       DATA DIVISION.
       WORKING-STORAGE SECTION.

      *> INPUT FROM NODE.JS
       01 ORDER-LINE PIC X(200).

       01 INPUT-FIELDS.
          05 Q1-TEXT PIC X(10).
          05 Q2-TEXT PIC X(10).
          05 Q3-TEXT PIC X(10).
          05 Q4-TEXT PIC X(10).
          05 Q5-TEXT PIC X(10).
          05 Q6-TEXT PIC X(10).
          05 Q7-TEXT PIC X(10).
          05 Q8-TEXT PIC X(10).
          05 DELIVERY-TEXT PIC X(10).

      *> PRODUCT QUANTITIES
       01 PRODUCT-QUANTITIES.
          05 Q1 PIC S9(4) COMP-5.
          05 Q2 PIC S9(4) COMP-5.
          05 Q3 PIC S9(4) COMP-5.
          05 Q4 PIC S9(4) COMP-5.
          05 Q5 PIC S9(4) COMP-5.
          05 Q6 PIC S9(4) COMP-5.
          05 Q7 PIC S9(4) COMP-5.
          05 Q8 PIC S9(4) COMP-5.

       01 DELIVERY-CODE PIC S9(4) COMP-5.

      *> INVENTORY LIMITS
       01 PRODUCT-STOCK.
          05 STOCK-1 PIC 9(3) VALUE 25.
          05 STOCK-2 PIC 9(3) VALUE 15.
          05 STOCK-3 PIC 9(3) VALUE 10.
          05 STOCK-4 PIC 9(3) VALUE 30.
          05 STOCK-5 PIC 9(3) VALUE 8.
          05 STOCK-6 PIC 9(3) VALUE 3.
          05 STOCK-7 PIC 9(3) VALUE 20.
          05 STOCK-8 PIC 9(3) VALUE 12.

      *> PRODUCT PRICES IN EMERALDS
       01 PRODUCT-PRICES.
          05 PRICE-1 PIC 9(3) VALUE 4.
          05 PRICE-2 PIC 9(3) VALUE 7.
          05 PRICE-3 PIC 9(3) VALUE 12.
          05 PRICE-4 PIC 9(3) VALUE 5.
          05 PRICE-5 PIC 9(3) VALUE 15.
          05 PRICE-6 PIC 9(3) VALUE 32.
          05 PRICE-7 PIC 9(3) VALUE 6.
          05 PRICE-8 PIC 9(3) VALUE 8.

      *> ORDER CALCULATIONS
       01 SUBTOTAL PIC 9(7) VALUE 0.
       01 DELIVERY-FEE PIC 9(7) VALUE 0.
       01 GRAND-TOTAL PIC 9(7) VALUE 0.

       PROCEDURE DIVISION.

       MAIN-PROCESS.

      *> RECEIVE ORDER DATA
           ACCEPT ORDER-LINE

      *> SEPARATE THE INPUT FIELDS
           UNSTRING ORDER-LINE
               DELIMITED BY ","
               INTO Q1-TEXT
                    Q2-TEXT
                    Q3-TEXT
                    Q4-TEXT
                    Q5-TEXT
                    Q6-TEXT
                    Q7-TEXT
                    Q8-TEXT
                    DELIVERY-TEXT
           END-UNSTRING

      *> VALIDATE NUMERIC INPUTS
           IF FUNCTION TEST-NUMVAL(Q1-TEXT) NOT = 0
               PERFORM INVALID-INPUT
           END-IF

           IF FUNCTION TEST-NUMVAL(Q2-TEXT) NOT = 0
               PERFORM INVALID-INPUT
           END-IF

           IF FUNCTION TEST-NUMVAL(Q3-TEXT) NOT = 0
               PERFORM INVALID-INPUT
           END-IF

           IF FUNCTION TEST-NUMVAL(Q4-TEXT) NOT = 0
               PERFORM INVALID-INPUT
           END-IF

           IF FUNCTION TEST-NUMVAL(Q5-TEXT) NOT = 0
               PERFORM INVALID-INPUT
           END-IF

           IF FUNCTION TEST-NUMVAL(Q6-TEXT) NOT = 0
               PERFORM INVALID-INPUT
           END-IF

           IF FUNCTION TEST-NUMVAL(Q7-TEXT) NOT = 0
               PERFORM INVALID-INPUT
           END-IF

           IF FUNCTION TEST-NUMVAL(Q8-TEXT) NOT = 0
               PERFORM INVALID-INPUT
           END-IF

           IF FUNCTION TEST-NUMVAL(DELIVERY-TEXT)
               NOT = 0
               PERFORM INVALID-INPUT
           END-IF

      *> CONVERT INPUT INTO NUMERIC VALUES
           COMPUTE Q1 = FUNCTION NUMVAL(Q1-TEXT)
           COMPUTE Q2 = FUNCTION NUMVAL(Q2-TEXT)
           COMPUTE Q3 = FUNCTION NUMVAL(Q3-TEXT)
           COMPUTE Q4 = FUNCTION NUMVAL(Q4-TEXT)
           COMPUTE Q5 = FUNCTION NUMVAL(Q5-TEXT)
           COMPUTE Q6 = FUNCTION NUMVAL(Q6-TEXT)
           COMPUTE Q7 = FUNCTION NUMVAL(Q7-TEXT)
           COMPUTE Q8 = FUNCTION NUMVAL(Q8-TEXT)

           COMPUTE DELIVERY-CODE =
               FUNCTION NUMVAL(DELIVERY-TEXT)

      *> VALIDATE PRODUCT QUANTITIES
           IF Q1 < 0 OR Q1 > STOCK-1
               DISPLAY "ERROR|STOCK|1"
               STOP RUN
           END-IF

           IF Q2 < 0 OR Q2 > STOCK-2
               DISPLAY "ERROR|STOCK|2"
               STOP RUN
           END-IF

           IF Q3 < 0 OR Q3 > STOCK-3
               DISPLAY "ERROR|STOCK|3"
               STOP RUN
           END-IF

           IF Q4 < 0 OR Q4 > STOCK-4
               DISPLAY "ERROR|STOCK|4"
               STOP RUN
           END-IF

           IF Q5 < 0 OR Q5 > STOCK-5
               DISPLAY "ERROR|STOCK|5"
               STOP RUN
           END-IF

           IF Q6 < 0 OR Q6 > STOCK-6
               DISPLAY "ERROR|STOCK|6"
               STOP RUN
           END-IF

           IF Q7 < 0 OR Q7 > STOCK-7
               DISPLAY "ERROR|STOCK|7"
               STOP RUN
           END-IF

           IF Q8 < 0 OR Q8 > STOCK-8
               DISPLAY "ERROR|STOCK|8"
               STOP RUN
           END-IF

      *> VALIDATE DELIVERY METHOD
           IF DELIVERY-CODE < 1 OR DELIVERY-CODE > 4
               DISPLAY "ERROR|DELIVERY"
               STOP RUN
           END-IF

      *> CALCULATE PRODUCT SUBTOTALS
           COMPUTE SUBTOTAL =
               (Q1 * PRICE-1) +
               (Q2 * PRICE-2) +
               (Q3 * PRICE-3) +
               (Q4 * PRICE-4) +
               (Q5 * PRICE-5) +
               (Q6 * PRICE-6) +
               (Q7 * PRICE-7) +
               (Q8 * PRICE-8)

      *> CALCULATE DELIVERY FEE
           EVALUATE DELIVERY-CODE
               WHEN 1
                   MOVE 0 TO DELIVERY-FEE
               WHEN 2
                   MOVE 2 TO DELIVERY-FEE
               WHEN 3
                   MOVE 5 TO DELIVERY-FEE
               WHEN 4
                   MOVE 10 TO DELIVERY-FEE
           END-EVALUATE

      *> CALCULATE GRAND TOTAL
           COMPUTE GRAND-TOTAL =
               SUBTOTAL + DELIVERY-FEE

      *> RETURN RESULTS TO NODE.JS
           DISPLAY "OK|"
               SUBTOTAL "|"
               DELIVERY-FEE "|"
               GRAND-TOTAL

           STOP RUN.

       INVALID-INPUT.
           DISPLAY "ERROR|INVALID_INPUT"
           STOP RUN.
