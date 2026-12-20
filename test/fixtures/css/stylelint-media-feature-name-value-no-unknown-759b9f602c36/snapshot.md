## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,28] colon[28,29] whitespace[29,30] ident[30,35] right-parenthesis[35,36] whitespace[36,37] left-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="media" name[1,6] block[37,39]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,36] value="("
      value[0]: Ident[8,28] value="prefers-color-scheme"
      value[1]: Colon[28,29] value=":"
      value[2]: Whitespace[29,30] value=" "
      value[3]: Ident[30,35] value="light"
    prelude[2]: Whitespace[36,37] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (prefers-color-scheme: light) {
}

```

## prints {"mode":"copy"}: code

```
@media (prefers-color-scheme: light) {}
```
