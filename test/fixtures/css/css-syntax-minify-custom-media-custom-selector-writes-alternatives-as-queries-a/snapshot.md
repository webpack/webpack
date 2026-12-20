## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] delim[24,25] delim[25,26] dimension[26,29|26,27|27,29]integer right-parenthesis[29,30] comma[30,31] left-parenthesis[31,32] ident[32,37] right-parenthesis[37,38] semicolon[38,39] at-keyword[39,45|40,45] whitespace[45,46] ident[46,52] whitespace[52,53] ident[53,56] whitespace[56,57] left-parenthesis[57,58] ident[58,61] right-parenthesis[61,62] left-curly-bracket[62,63] ident[63,64] left-curly-bracket[64,65] ident[65,70] colon[70,71] ident[71,74] right-curly-bracket[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules[0]: AtRule[0,38] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,30] value="("
      value[0]: Ident[19,24] value="width"
      value[1]: Delim[24,25] value=">"
      value[2]: Delim[25,26] value="="
      value[3]: Dimension[26,29] name="px" value=1 integer name[27,29] value[26,27]
    prelude[4]: Comma[30,31] value=","
    prelude[5]: SimpleBlock[31,38] value="("
      value: Ident[32,37] value="hover"
  rules[1]: AtRule[39,76] name="media" name[40,45] block[62,76]
    prelude[0]: Whitespace[45,46] value=" "
    prelude[1]: Ident[46,52] value="screen"
    prelude[2]: Whitespace[52,53] value=" "
    prelude[3]: Ident[53,56] value="and"
    prelude[4]: Whitespace[56,57] value=" "
    prelude[5]: SimpleBlock[57,62] value="("
      value: Ident[58,61] value="--m"
    rules: QualifiedRule[63,75] block[64,75]
      prelude: Ident[63,64] value="a"
      declarations: Declaration[65,74] name="color" name[65,70] value[71,74]
        value: Ident[71,74] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (width>=1px), (hover);
@media screen and (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (width>=1px),(hover);@media screen and (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 90"]},"transforms":{"customMedia":true}}: code

```
@media screen and (min-width:1px),screen and (hover){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (width>=1px),(hover);@media screen and (--m){a{color:red}}
```
