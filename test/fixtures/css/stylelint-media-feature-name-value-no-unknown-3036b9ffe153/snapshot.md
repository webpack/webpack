## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] colon[13,14] whitespace[14,15] ident[15,21] right-parenthesis[21,22] whitespace[22,23] ident[23,26] whitespace[26,27] left-parenthesis[27,28] ident[28,33] colon[33,34] whitespace[34,35] ident[35,42] right-parenthesis[42,43] whitespace[43,44] left-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="media" name[1,6] block[44,46]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,22] value="("
      value[0]: Ident[8,13] value="color"
      value[1]: Colon[13,14] value=":"
      value[2]: Whitespace[14,15] value=" "
      value[3]: Ident[15,21] value="purple"
    prelude[2]: Whitespace[22,23] value=" "
    prelude[3]: Ident[23,26] value="and"
    prelude[4]: Whitespace[26,27] value=" "
    prelude[5]: SimpleBlock[27,43] value="("
      value[0]: Ident[28,33] value="hover"
      value[1]: Colon[33,34] value=":"
      value[2]: Whitespace[34,35] value=" "
      value[3]: Ident[35,42] value="pointer"
    prelude[6]: Whitespace[43,44] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (color: purple) and (hover: pointer) {
}

```

## prints {"mode":"copy"}: code

```
@media (color: purple) and (hover: pointer) {}
```
