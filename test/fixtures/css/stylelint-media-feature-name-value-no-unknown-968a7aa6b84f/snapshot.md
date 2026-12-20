## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,30] colon[30,31] whitespace[31,32] ident[32,45] right-parenthesis[45,46] whitespace[46,47] left-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="media" name[1,6] block[47,49]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,46] value="("
      value[0]: Ident[8,30] value="prefers-reduced-motion"
      value[1]: Colon[30,31] value=":"
      value[2]: Whitespace[31,32] value=" "
      value[3]: Ident[32,45] value="no-preference"
    prelude[2]: Whitespace[46,47] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (prefers-reduced-motion: no-preference) {
}

```

## prints {"mode":"copy"}: code

```
@media (prefers-reduced-motion: no-preference) {}
```
