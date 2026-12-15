## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,28] colon[28,29] whitespace[29,30] ident[30,41] right-parenthesis[41,42] whitespace[42,43] left-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="media" name[1,6] block[43,45]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,42] value="("
      value[0]: Ident[8,28] value="environment-blending"
      value[1]: Colon[28,29] value=":"
      value[2]: Whitespace[29,30] value=" "
      value[3]: Ident[30,41] value="subtractive"
    prelude[2]: Whitespace[42,43] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (environment-blending: subtractive) {
}

```

## prints {"mode":"copy"}: code

```
@media (environment-blending: subtractive) {}
```
