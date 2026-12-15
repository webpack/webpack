## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] comment[19,34|21,32|19,21]/* ident[34,41] right-parenthesis[41,42] whitespace[42,43] left-curly-bracket[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="media" name[1,6] block[43,46]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,42] value="("
      value: Ident[34,41] value="unknown"
    prelude[6]: Whitespace[42,43] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (/* a comment */unknown) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (/* a comment */unknown) { }
```
