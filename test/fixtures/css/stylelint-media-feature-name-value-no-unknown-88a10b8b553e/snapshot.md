## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,27] colon[27,28] whitespace[28,29] ident[29,37] right-parenthesis[37,38] whitespace[38,39] left-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="media" name[1,6] block[39,41]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,38] value="("
      value[0]: Ident[8,27] value="video-dynamic-range"
      value[1]: Colon[27,28] value=":"
      value[2]: Whitespace[28,29] value=" "
      value[3]: Ident[29,37] value="standard"
    prelude[2]: Whitespace[38,39] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (video-dynamic-range: standard) {
}

```

## prints {"mode":"copy"}: code

```
@media (video-dynamic-range: standard) {}
```
