## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,28] colon[28,29] whitespace[29,30] ident[30,34] right-parenthesis[34,35] whitespace[35,36] left-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="media" name[1,6] block[36,38]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,35] value="("
      value[0]: Ident[8,28] value="prefers-color-scheme"
      value[1]: Colon[28,29] value=":"
      value[2]: Whitespace[29,30] value=" "
      value[3]: Ident[30,34] value="dark"
    prelude[2]: Whitespace[35,36] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (prefers-color-scheme: dark) {
}

```

## prints {"mode":"copy"}: code

```
@media (prefers-color-scheme: dark) {}
```
