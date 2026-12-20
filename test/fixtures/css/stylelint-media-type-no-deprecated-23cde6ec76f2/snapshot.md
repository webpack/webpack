## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,15] whitespace[15,16] ident[16,19] whitespace[19,20] left-parenthesis[20,21] ident[21,30] colon[30,31] whitespace[31,32] dimension[32,37|32,35|35,37]integer right-parenthesis[37,38] comma[38,39] whitespace[39,40] ident[40,50] whitespace[50,51] ident[51,54] whitespace[54,55] left-parenthesis[55,56] ident[56,65] colon[65,66] whitespace[66,67] dimension[67,73|67,71|71,73]integer right-parenthesis[73,74] whitespace[74,75] left-curly-bracket[75,76] right-curly-bracket[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: AtRule[0,77] name="media" name[1,6] block[75,77]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,15] value="handheld"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: Ident[16,19] value="and"
    prelude[4]: Whitespace[19,20] value=" "
    prelude[5]: SimpleBlock[20,38] value="("
      value[0]: Ident[21,30] value="max-width"
      value[1]: Colon[30,31] value=":"
      value[2]: Whitespace[31,32] value=" "
      value[3]: Dimension[32,37] name="px" value=800 integer name[35,37] value[32,35]
    prelude[6]: Comma[38,39] value=","
    prelude[7]: Whitespace[39,40] value=" "
    prelude[8]: Ident[40,50] value="projection"
    prelude[9]: Whitespace[50,51] value=" "
    prelude[10]: Ident[51,54] value="and"
    prelude[11]: Whitespace[54,55] value=" "
    prelude[12]: SimpleBlock[55,74] value="("
      value[0]: Ident[56,65] value="min-width"
      value[1]: Colon[65,66] value=":"
      value[2]: Whitespace[66,67] value=" "
      value[3]: Dimension[67,73] name="px" value=1200 integer name[71,73] value[67,71]
    prelude[13]: Whitespace[74,75] value=" "
```

## prints {"mode":"beautify"}: code

```
@media handheld and (max-width: 800px), projection and (min-width: 1200px) {
}

```

## prints {"mode":"copy"}: code

```
@media handheld and (max-width: 800px), projection and (min-width: 1200px) {}
```
