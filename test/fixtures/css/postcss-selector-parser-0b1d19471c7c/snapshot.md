## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,24|19,22|22,24]integer right-parenthesis[24,25] comma[25,26] whitespace[26,27] left-parenthesis[27,28] ident[28,38] colon[38,39] whitespace[39,40] dimension[40,45|40,43|43,45]integer right-parenthesis[45,46] left-curly-bracket[46,47] ident[47,52] colon[52,53] ident[53,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: AtRule[0,57] name="media" name[1,6] block[46,57]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,24] name="px" value=700 integer name[22,24] value[19,22]
    prelude[2]: Comma[25,26] value=","
    prelude[3]: Whitespace[26,27] value=" "
    prelude[4]: SimpleBlock[27,46] value="("
      value[0]: Ident[28,38] value="min-height"
      value[1]: Colon[38,39] value=":"
      value[2]: Whitespace[39,40] value=" "
      value[3]: Dimension[40,45] name="px" value=400 integer name[43,45] value[40,43]
    declarations: Declaration[47,56] name="color" name[47,52] value[53,56]
      value: Ident[53,56] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 700px), (min-height: 400px) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@media (width>=700px),(height>=400px){color:red}
```

## prints {"mode":"copy"}: code

```
@media (min-width: 700px), (min-height: 400px){color:red}
```
