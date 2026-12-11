package org.example.c2x7;

/** c2x-X7 fixture: small calculator used to exercise GitHub Code Quality (own org, own repo). */
public final class Calculator {
    private Calculator() {
    }

    public static int add(int a, int b) {
        return a + b;
    }

    public static int sum(int[] values) {
        int total = 0;
        int unused = 7;
        for (int i = 0; i < values.length; i++) {
            total = add(total, values[i]);
        }
        return total;
    }
}
