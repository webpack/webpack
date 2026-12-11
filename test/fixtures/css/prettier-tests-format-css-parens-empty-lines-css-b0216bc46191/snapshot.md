## tokenizes: tokens

```
delim[0,1] ident[1,8] colon[8,9] whitespace[9,10] left-parenthesis[10,11] whitespace[11,16] string[16,22|17,21] colon[22,23] whitespace[23,24] delim[24,25] ident[25,34] comma[34,35] whitespace[35,40] string[40,60|41,59] colon[60,61] whitespace[61,62] delim[62,63] ident[63,71] comma[71,72] whitespace[72,83] string[83,105|84,104] colon[105,106] whitespace[106,107] delim[107,108] ident[108,116] comma[116,117] whitespace[117,122] string[122,143|123,142] colon[143,144] whitespace[144,145] delim[145,146] ident[146,154] whitespace[154,155] right-parenthesis[155,156] semicolon[156,157] whitespace[157,158] end=158
```

## parses: tree

```
Stylesheet[0,158]
```

## parses: errors

```
error[158,158]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
$colours: (
    "text": $light-100,
    "background-primary": $dark-300,






    "background-secondary": $dark-200,
    "background-tertiary": $dark-100
);

```
