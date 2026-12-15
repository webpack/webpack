## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,24] colon[24,25] whitespace[25,26] ident[26,30] right-parenthesis[30,31] whitespace[31,32] left-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="media" name[1,6] block[32,34]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,31] value="("
      value[0]: Ident[8,24] value="prefers-contrast"
      value[1]: Colon[24,25] value=":"
      value[2]: Whitespace[25,26] value=" "
      value[3]: Ident[26,30] value="less"
    prelude[2]: Whitespace[31,32] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (prefers-contrast: less) {
}

```

## prints {"mode":"copy"}: code

```
@media (prefers-contrast: less) {}
```
