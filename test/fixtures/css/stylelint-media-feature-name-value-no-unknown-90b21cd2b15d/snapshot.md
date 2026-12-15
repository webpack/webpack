## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,28] colon[28,29] whitespace[29,30] ident[30,36] right-parenthesis[36,37] whitespace[37,38] left-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="media" name[1,6] block[38,40]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,37] value="("
      value[0]: Ident[8,28] value="environment-blending"
      value[1]: Colon[28,29] value=":"
      value[2]: Whitespace[29,30] value=" "
      value[3]: Ident[30,36] value="opaque"
    prelude[2]: Whitespace[37,38] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (environment-blending: opaque) {
}

```

## prints {"mode":"copy"}: code

```
@media (environment-blending: opaque) {}
```
