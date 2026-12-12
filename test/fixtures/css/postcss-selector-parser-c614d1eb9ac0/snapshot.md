## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,8] left-parenthesis[8,9] ident[9,18] colon[18,19] whitespace[19,21] dimension[21,26|21,24|24,26]integer right-parenthesis[26,27] whitespace[27,29] ident[29,32] whitespace[32,35] left-parenthesis[35,36] ident[36,47] colon[47,48] whitespace[48,51] ident[51,60] right-parenthesis[60,61] left-curly-bracket[61,62] ident[62,67] colon[67,68] ident[68,71] right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules: AtRule[0,72] name="media" name[1,6] block[61,72]
    prelude[0]: Whitespace[6,8] value="  "
    prelude[1]: SimpleBlock[8,27] value="("
      value[0]: Ident[9,18] value="min-width"
      value[1]: Colon[18,19] value=":"
      value[2]: Whitespace[19,21] value="  "
      value[3]: Dimension[21,26] name="px" value=700 integer name[24,26] value[21,24]
    prelude[2]: Whitespace[27,29] value="  "
    prelude[3]: Ident[29,32] value="and"
    prelude[4]: Whitespace[32,35] value="   "
    prelude[5]: SimpleBlock[35,61] value="("
      value[0]: Ident[36,47] value="orientation"
      value[1]: Colon[47,48] value=":"
      value[2]: Whitespace[48,51] value="   "
      value[3]: Ident[51,60] value="landscape"
    declarations: Declaration[62,71] name="color" name[62,67] value[68,71]
      value: Ident[68,71] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (min-width:  700px) and (orientation:   landscape) {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
@media (width>=700px) and (orientation:landscape){color:red}
```

## prints {"mode":"copy"}: code

```
@media  (min-width:  700px)  and   (orientation:   landscape){color:red}
```
