## tokenizes: tokens

```
ident[0,2] colon[2,3] ident[3,7] semicolon[7,8] ident[8,12] colon[12,13] ident[13,17] right-curly-bracket[17,18] ident[18,20] colon[20,21] ident[21,25] semicolon[25,26] ident[26,31] colon[31,32] number[32,33]integer semicolon[33,34] ident[34,40] colon[40,41] number[41,42]integer semicolon[42,43] ident[43,47] colon[47,48] ident[48,52] right-curly-bracket[52,53] ident[53,61] colon[61,62] right-curly-bracket[62,63] string[63,69|64,68] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
```

## parses: errors

```
warning[17,18]:unexpected-right-curly-bracket warning[52,53]:unexpected-right-curly-bracket warning[62,63]:unexpected-right-curly-bracket warning[69,70]:unexpected-right-curly-bracket error[70,70]:eof-in-qualified-rule
```

## prints {"environment":{"browsers":["android 4.4"]},"transforms":{"lowerUnsupported":false},"as":"block-contents","mode":"minify"}: code

```
op:auto;left:auto}op:auto;right:0;bottom:0;left:auto}acontent:}'it\'s'}
```

## prints {"mode":"copy"}: code

```
op:auto;left:auto}op:auto;right:0;bottom:0;left:auto}acontent:}"it's"}
```
