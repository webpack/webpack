## tokenizes: tokens

```
comment[0,27|2,25|0,2]/* whitespace[27,28] comment[28,68|30,66|28,30]/* end=68
```

## parses: tree

```
Stylesheet[27,68]
```

## prints {"mode":"copy"}: code

```
/* stylelint-disable foo */
/* stylelint-disable -- a description */
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable foo */
/* stylelint-disable -- a description */

```
