## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,40] right-parenthesis[40,41] whitespace[41,42] left-curly-bracket[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="media" name[1,6] block[42,45]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,41] value="("
      value: Ident[19,40] value="MY-MEDIA-FEATURE-NAME"
    prelude[6]: Whitespace[41,42] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (my-media-feature-name) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (MY-MEDIA-FEATURE-NAME) { }
```
