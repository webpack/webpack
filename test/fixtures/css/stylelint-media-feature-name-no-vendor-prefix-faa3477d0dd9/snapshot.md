## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,26] colon[26,27] whitespace[27,28] dimension[28,33|28,30|30,33]integer right-parenthesis[33,34] whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: AtRule[0,37] name="media" name[1,6] block[35,37]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,34] value="("
      value[0]: Ident[8,26] value="-ms-min-resolution"
      value[1]: Colon[26,27] value=":"
      value[2]: Whitespace[27,28] value=" "
      value[3]: Dimension[28,33] name="dpi" value=96 integer name[30,33] value[28,30]
    prelude[2]: Whitespace[34,35] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (-ms-min-resolution: 96dpi) {
}

```

## prints {"mode":"copy"}: code

```
@media (-ms-min-resolution: 96dpi) {}
```
