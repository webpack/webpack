## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] whitespace[11,12] left-parenthesis[12,13] ident[13,18] right-parenthesis[18,19] right-parenthesis[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="media" name[1,6] block[21,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,20] value="("
      value[0]: Ident[8,11] value="not"
      value[1]: Whitespace[11,12] value=" "
      value[2]: SimpleBlock[12,19] value="("
        value: Ident[13,18] value="width"
    prelude[2]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (not (width)) {
}

```

## prints {"mode":"copy"}: code

```
@media (not (width)) { }
```
