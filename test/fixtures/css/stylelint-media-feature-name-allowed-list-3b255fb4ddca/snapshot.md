## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] colon[13,14] whitespace[14,15] dimension[15,19|15,17|17,19]integer right-parenthesis[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="media" name[1,6] block[21,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,20] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Colon[13,14] value=":"
      value[2]: Whitespace[14,15] value=" "
      value[3]: Dimension[15,19] name="em" value=50 integer name[17,19] value[15,17]
    prelude[2]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (width: 50em) {
}

```

## prints {"mode":"copy"}: code

```
@media (width: 50em) { }
```
