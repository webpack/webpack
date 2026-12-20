## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] ident[19,26] right-parenthesis[26,27] whitespace[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="media" name[1,6] block[28,30]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,27] value="("
      value[0]: Ident[8,17] value="scripting"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Ident[19,26] value="enabled"
    prelude[2]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (scripting: enabled) {
}

```

## prints {"mode":"copy"}: code

```
@media (scripting: enabled) {}
```
