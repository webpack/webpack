## tokenizes: tokens

```
comment[0,44|2,42|0,2]/* whitespace[44,46] ident[46,51] colon[51,52] whitespace[52,53] left-curly-bracket[53,54] whitespace[54,57] ident[57,62] colon[62,63] whitespace[63,64] ident[64,67] semicolon[67,68] whitespace[68,71] comment[71,115|73,113|71,73]/* whitespace[115,116] right-curly-bracket[116,117] whitespace[117,118] end=118
```

## parses: tree

```
Stylesheet[44,118]
```

## prints {"mode":"copy"}: code

```
/* 😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄 */

--foo: {
  color: red;
  /* 😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄 */
}

```

## prints {"mode":"beautify"}: code

```
/* 😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄 */
/* 😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄😄 */

```
