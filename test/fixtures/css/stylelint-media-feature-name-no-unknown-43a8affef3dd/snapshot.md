## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,28] colon[28,29] whitespace[29,30] ident[30,38] right-parenthesis[38,39] whitespace[39,40] left-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="media" name[1,6] block[40,42]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,39] value="("
      value[0]: Ident[8,28] value="environment-blending"
      value[1]: Colon[28,29] value=":"
      value[2]: Whitespace[29,30] value=" "
      value[3]: Ident[30,38] value="additive"
    prelude[2]: Whitespace[39,40] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (environment-blending: additive) {
}

```

## prints {"mode":"copy"}: code

```
@media (environment-blending: additive) {}
```
