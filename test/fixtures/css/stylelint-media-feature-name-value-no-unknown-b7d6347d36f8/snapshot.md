## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,20] colon[20,21] whitespace[21,22] ident[22,40] right-parenthesis[40,41] whitespace[41,42] left-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="media" name[1,6] block[42,44]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,41] value="("
      value[0]: Ident[8,20] value="display-mode"
      value[1]: Colon[20,21] value=":"
      value[2]: Whitespace[21,22] value=" "
      value[3]: Ident[22,40] value="picture-in-picture"
    prelude[2]: Whitespace[41,42] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (display-mode: picture-in-picture) {
}

```

## prints {"mode":"copy"}: code

```
@media (display-mode: picture-in-picture) {}
```
