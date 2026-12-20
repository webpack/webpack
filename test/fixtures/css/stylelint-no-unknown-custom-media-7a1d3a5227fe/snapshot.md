## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] semicolon[28,29] whitespace[29,30] at-keyword[30,43|31,43] whitespace[43,44] ident[44,49] whitespace[49,50] left-parenthesis[50,51] ident[51,60] colon[60,61] whitespace[61,62] dimension[62,66|62,64|64,66]integer right-parenthesis[66,67] semicolon[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: AtRule[0,28] name="media" name[1,6] block[26,28]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,25] value="("
      value: Ident[19,24] value="--bar"
    prelude[6]: Whitespace[25,26] value=" "
```

## parses: errors

```
error[68,68]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
@media screen and (--bar) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (--bar) {}; @custom-media --bar (max-width: 30em);
```
