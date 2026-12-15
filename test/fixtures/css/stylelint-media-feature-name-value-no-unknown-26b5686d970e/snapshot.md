## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,19] colon[19,20] whitespace[20,21] ident[21,30] right-parenthesis[30,31] whitespace[31,32] left-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="media" name[1,6] block[32,34]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,31] value="("
      value[0]: Ident[8,19] value="color-gamut"
      value[1]: Colon[19,20] value=":"
      value[2]: Whitespace[20,21] value=" "
      value[3]: Ident[21,30] value="--bar-baz"
    prelude[2]: Whitespace[31,32] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (color-gamut: --bar-baz) {
}

```

## prints {"mode":"copy"}: code

```
@media (color-gamut: --bar-baz) {}
```
