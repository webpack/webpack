## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,22] colon[22,23] whitespace[23,24] dimension[24,30|24,27|27,30]integer right-parenthesis[30,31] whitespace[31,32] left-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="media" name[1,6] block[32,34]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,31] value="("
      value[0]: Ident[8,22] value="min-resolution"
      value[1]: Colon[22,23] value=":"
      value[2]: Whitespace[23,24] value=" "
      value[3]: Dimension[24,30] name="dpi" value=300 integer name[27,30] value[24,27]
    prelude[2]: Whitespace[31,32] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-resolution: 300dpi) {
}

```

## prints {"mode":"copy"}: code

```
@media (min-resolution: 300dpi) {}
```
