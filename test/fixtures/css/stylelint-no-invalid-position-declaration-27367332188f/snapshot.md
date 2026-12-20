## tokenizes: tokens

```
comment[0,13|2,11|0,2]/* whitespace[13,14] ident[14,19] colon[19,20] whitespace[20,21] ident[21,24] semicolon[24,25] whitespace[25,26] comment[26,47|28,45|26,28]/* end=47
```

## parses: tree

```
Stylesheet[13,47]
```

## parses: errors

```
error[47,47]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
/* Comment */
--foo: red;
/* Another comment */
```

## prints {"mode":"beautify"}: code

```
/* Comment */
/* Another comment */

```
