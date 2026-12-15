## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] left-parenthesis[8,9] ident[9,18] colon[18,19] whitespace[19,20] dimension[20,25|20,23|23,25]integer right-parenthesis[25,26] whitespace[26,27] ident[27,30] whitespace[30,31] left-parenthesis[31,32] ident[32,37] colon[37,38] whitespace[38,39] ident[39,44] right-parenthesis[44,45] whitespace[45,46] ident[46,48] whitespace[48,49] left-parenthesis[49,50] ident[50,62] colon[62,63] whitespace[63,64] number[64,65]integer whitespace[65,66] delim[66,67] whitespace[67,68] number[68,69]integer right-parenthesis[69,70] right-parenthesis[70,71] whitespace[71,72] left-curly-bracket[72,73] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules: AtRule[0,74] name="media" name[1,6] block[72,74]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,71] value="("
      value[0]: SimpleBlock[8,26] value="("
        value[0]: Ident[9,18] value="min-width"
        value[1]: Colon[18,19] value=":"
        value[2]: Whitespace[19,20] value=" "
        value[3]: Dimension[20,25] name="px" value=300 integer name[23,25] value[20,23]
      value[1]: Whitespace[26,27] value=" "
      value[2]: Ident[27,30] value="and"
      value[3]: Whitespace[30,31] value=" "
      value[4]: SimpleBlock[31,45] value="("
        value[0]: Ident[32,37] value="hover"
        value[1]: Colon[37,38] value=":"
        value[2]: Whitespace[38,39] value=" "
        value[3]: Ident[39,44] value="hover"
      value[5]: Whitespace[45,46] value=" "
      value[6]: Ident[46,48] value="or"
      value[7]: Whitespace[48,49] value=" "
      value[8]: SimpleBlock[49,70] value="("
        value[0]: Ident[50,62] value="aspect-ratio"
        value[1]: Colon[62,63] value=":"
        value[2]: Whitespace[63,64] value=" "
        value[3]: Number[64,65] value=1 integer value[64,65]
        value[4]: Whitespace[65,66] value=" "
        value[5]: Delim[66,67] value="/"
        value[6]: Whitespace[67,68] value=" "
        value[7]: Number[68,69] value=1 integer value[68,69]
    prelude[2]: Whitespace[71,72] value=" "
```

## prints {"mode":"beautify"}: code

```
@media ((min-width: 300px) and (hover: hover) or (aspect-ratio: 1 / 1)) {
}

```

## prints {"mode":"copy"}: code

```
@media ((min-width: 300px) and (hover: hover) or (aspect-ratio: 1 / 1)) {}
```
