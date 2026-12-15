## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,28] colon[28,29] whitespace[29,30] ident[30,43] right-parenthesis[43,44] whitespace[44,45] left-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="media" name[1,6] block[45,47]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,44] value="("
      value[0]: Ident[8,28] value="prefers-reduced-data"
      value[1]: Colon[28,29] value=":"
      value[2]: Whitespace[29,30] value=" "
      value[3]: Ident[30,43] value="no-preference"
    prelude[2]: Whitespace[44,45] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (prefers-reduced-data: no-preference) {
}

```

## prints {"mode":"copy"}: code

```
@media (prefers-reduced-data: no-preference) {}
```
