## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,11|8,9|9,11]integer whitespace[11,12] delim[12,13] whitespace[13,14] ident[14,19] right-parenthesis[19,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,23] name="media" name[1,6] block[21,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,20] value="("
      value[0]: Dimension[8,11] name="px" value=1 integer name[9,11] value[8,9]
      value[1]: Whitespace[11,12] value=" "
      value[2]: Delim[12,13] value="="
      value[3]: Whitespace[13,14] value=" "
      value[4]: Ident[14,19] value="width"
    prelude[2]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (1px = width) {
}

```

## prints {"mode":"copy"}: code

```
@media (1px = width) {}
```
