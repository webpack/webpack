## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,29] whitespace[29,30] delim[30,31] whitespace[31,32] number[32,33]integer right-parenthesis[33,34] whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: AtRule[0,37] name="media" name[1,6] block[35,37]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,34] value="("
      value[0]: Ident[8,29] value="-o-device-pixel-ratio"
      value[1]: Whitespace[29,30] value=" "
      value[2]: Delim[30,31] value=">"
      value[3]: Whitespace[31,32] value=" "
      value[4]: Number[32,33] value=1 integer value[32,33]
    prelude[2]: Whitespace[34,35] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (-o-device-pixel-ratio > 1) {
}

```

## prints {"mode":"copy"}: code

```
@media (-o-device-pixel-ratio > 1) {}
```
