## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-parenthesis[15,16] ident[16,25] colon[25,26] whitespace[26,27] dimension[27,32|27,30|30,32]integer right-parenthesis[32,33] whitespace[33,34] ident[34,37] whitespace[37,38] left-parenthesis[38,39] ident[39,48] colon[48,49] whitespace[49,50] dimension[50,55|50,53|53,55]integer right-parenthesis[55,56] whitespace[56,57] left-curly-bracket[57,58] whitespace[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: AtRule[0,60] name="media" name[1,6] block[57,60]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Ident[11,14] value="and"
    prelude[4]: Whitespace[14,15] value=" "
    prelude[5]: SimpleBlock[15,33] value="("
      value[0]: Ident[16,25] value="min-width"
      value[1]: Colon[25,26] value=":"
      value[2]: Whitespace[26,27] value=" "
      value[3]: Dimension[27,32] name="px" value=500 integer name[30,32] value[27,30]
    prelude[6]: Whitespace[33,34] value=" "
    prelude[7]: Ident[34,37] value="and"
    prelude[8]: Whitespace[37,38] value=" "
    prelude[9]: SimpleBlock[38,56] value="("
      value[0]: Ident[39,48] value="max-width"
      value[1]: Colon[48,49] value=":"
      value[2]: Whitespace[49,50] value=" "
      value[3]: Dimension[50,55] name="px" value=200 integer name[53,55] value[50,53]
    prelude[10]: Whitespace[56,57] value=" "
```

## prints {"mode":"beautify"}: code

```
@media all and (min-width: 500px) and (max-width: 200px) {
}

```

## prints {"mode":"copy"}: code

```
@media all and (min-width: 500px) and (max-width: 200px) { }
```
