## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,21] colon[21,22] whitespace[22,23] ident[23,29] right-parenthesis[29,30] whitespace[30,31] left-curly-bracket[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="media" name[1,6] block[31,34]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,30] value="("
      value[0]: Ident[8,21] value="forced-colors"
      value[1]: Colon[21,22] value=":"
      value[2]: Whitespace[22,23] value=" "
      value[3]: Ident[23,29] value="active"
    prelude[2]: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (forced-colors: active) {
}

```

## prints {"mode":"copy"}: code

```
@media (forced-colors: active) { }
```
