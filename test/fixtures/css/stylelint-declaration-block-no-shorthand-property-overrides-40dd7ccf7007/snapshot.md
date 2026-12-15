## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] right-parenthesis[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,24] colon[24,25] whitespace[25,26] dimension[26,30|26,28|28,30]integer semicolon[30,31] whitespace[31,32] ident[32,44] colon[44,45] whitespace[45,46] dimension[46,50|46,48|48,50]integer semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="media" name[1,6] block[15,53]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value: Ident[8,13] value="color"
    prelude[2]: Whitespace[14,15] value=" "
    declarations[0]: Declaration[17,30] name="padding" name[17,24] value[26,30]
      value: Dimension[26,30] name="px" value=10 integer name[28,30] value[26,28]
    declarations[1]: Declaration[32,50] name="padding-left" name[32,44] value[46,50]
      value: Dimension[46,50] name="px" value=20 integer name[48,50] value[46,48]
```

## prints {"mode":"beautify"}: code

```
@media (color) {
  padding: 10px;
  padding-left: 20px;
}

```

## prints {"mode":"minify"}: code

```
@media (color){padding:10px 10px 10px 20px}
```

## prints {"mode":"copy"}: code

```
@media (color) { padding: 10px; padding-left: 20px; }
```
