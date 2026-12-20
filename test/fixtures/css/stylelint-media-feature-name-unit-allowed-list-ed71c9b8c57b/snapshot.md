## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,27] colon[27,28] whitespace[28,29] ident[29,33] right-parenthesis[33,34] whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: AtRule[0,37] name="media" name[1,6] block[35,37]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,34] value="("
      value[0]: Ident[8,27] value="video-dynamic-range"
      value[1]: Colon[27,28] value=":"
      value[2]: Whitespace[28,29] value=" "
      value[3]: Ident[29,33] value="high"
    prelude[2]: Whitespace[34,35] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (video-dynamic-range: high) {
}

```

## prints {"mode":"copy"}: code

```
@media (video-dynamic-range: high) {}
```
