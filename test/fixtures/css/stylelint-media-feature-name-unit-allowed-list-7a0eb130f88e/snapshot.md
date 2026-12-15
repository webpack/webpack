## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,14] colon[14,15] whitespace[15,16] dimension[16,21|16,18|18,21]integer right-parenthesis[21,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="media" name[1,6] block[23,25]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,22] value="("
      value[0]: Ident[8,14] value="height"
      value[1]: Colon[14,15] value=":"
      value[2]: Whitespace[15,16] value=" "
      value[3]: Dimension[16,21] name="rem" value=50 integer name[18,21] value[16,18]
    prelude[2]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (height: 50rem) {
}

```

## prints {"mode":"copy"}: code

```
@media (height: 50rem) {}
```
