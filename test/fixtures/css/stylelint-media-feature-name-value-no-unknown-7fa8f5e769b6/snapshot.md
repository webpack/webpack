## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,21] colon[21,22] whitespace[22,23] ident[23,31] right-parenthesis[31,32] whitespace[32,33] left-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="media" name[1,6] block[33,35]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,32] value="("
      value[0]: Ident[8,21] value="dynamic-range"
      value[1]: Colon[21,22] value=":"
      value[2]: Whitespace[22,23] value=" "
      value[3]: Ident[23,31] value="standard"
    prelude[2]: Whitespace[32,33] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (dynamic-range: standard) {
}

```

## prints {"mode":"copy"}: code

```
@media (dynamic-range: standard) {}
```
