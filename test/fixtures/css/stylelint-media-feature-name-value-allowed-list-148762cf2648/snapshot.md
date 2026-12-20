## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,13|8,11|11,13]integer whitespace[13,14] delim[14,15] whitespace[15,16] ident[16,25] whitespace[25,26] delim[26,27] whitespace[27,28] dimension[28,33|28,31|31,33]integer right-parenthesis[33,34] whitespace[34,35] ident[35,38] whitespace[38,39] left-parenthesis[39,40] ident[40,49] whitespace[49,50] delim[50,51] whitespace[51,52] dimension[52,58|52,56|56,58]integer right-parenthesis[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: AtRule[0,59] name="media" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,34] value="("
      value[0]: Dimension[8,13] name="px" value=400 integer name[11,13] value[8,11]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value="<"
      value[3]: Whitespace[15,16] value=" "
      value[4]: Ident[16,25] value="min-width"
      value[5]: Whitespace[25,26] value=" "
      value[6]: Delim[26,27] value="<"
      value[7]: Whitespace[27,28] value=" "
      value[8]: Dimension[28,33] name="px" value=500 integer name[31,33] value[28,31]
    prelude[2]: Whitespace[34,35] value=" "
    prelude[3]: Ident[35,38] value="and"
    prelude[4]: Whitespace[38,39] value=" "
    prelude[5]: SimpleBlock[39,59] value="("
      value[0]: Ident[40,49] value="min-width"
      value[1]: Whitespace[49,50] value=" "
      value[2]: Delim[50,51] value="<"
      value[3]: Whitespace[51,52] value=" "
      value[4]: Dimension[52,58] name="px" value=1200 integer name[56,58] value[52,56]
```

## prints {"mode":"beautify"}: code

```
@media (400px < min-width < 500px) and (min-width < 1200px);

```

## prints {"mode":"minify"}: code

```
@media (400px<min-width<500px) and (min-width<1200px);
```

## prints {"mode":"copy"}: code

```
@media (400px < min-width < 500px) and (min-width < 1200px)
```
