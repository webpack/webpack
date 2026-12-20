## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] dimension[18,24|18,22|22,24]integer right-parenthesis[24,25] left-curly-bracket[25,26] ident[26,29] colon[29,30] number[30,31]integer semicolon[31,32] ident[32,36] colon[36,37] number[37,38]integer semicolon[38,39] ident[39,44] colon[44,45] percentage[45,49|45,48]integer semicolon[49,50] right-curly-bracket[50,51] delim[51,52] left-curly-bracket[52,53] ident[53,58] colon[58,59] ident[59,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules[0]: AtRule[0,51] name="media" name[1,6] block[25,51]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Ident[8,17] value="max-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Dimension[18,24] name="px" value=1000 integer name[22,24] value[18,22]
    declarations[0]: Declaration[26,31] name="top" name[26,29] value[30,31]
      value: Number[30,31] value=0 integer value[30,31]
    declarations[1]: Declaration[32,38] name="left" name[32,36] value[37,38]
      value: Number[37,38] value=0 integer value[37,38]
    declarations[2]: Declaration[39,49] name="width" name[39,44] value[45,49]
      value: Percentage[45,49] value=100 integer value[45,48]
  rules[1]: QualifiedRule[51,63] block[52,63]
    prelude: Delim[51,52] value="*"
    declarations: Declaration[53,62] name="color" name[53,58] value[59,62]
      value: Ident[59,62] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (max-width: 1000px) {
  top: 0;
  left: 0;
  width: 100%;
}
* {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@media (width<=1000px){width:100%;top:0;left:0}*{color:red}
```

## prints {"mode":"copy"}: code

```
@media (max-width:1000px){top:0;left:0;width:100%;}*{color:red}
```
