## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] whitespace[13,14] delim[14,15] whitespace[15,16] dimension[16,21|16,19|19,21]integer right-parenthesis[21,22] whitespace[22,23] ident[23,26] whitespace[26,27] left-parenthesis[27,28] ident[28,34] whitespace[34,35] delim[35,36] whitespace[36,37] dimension[37,42|37,40|40,42]integer right-parenthesis[42,43] whitespace[43,44] left-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="media" name[1,6] block[44,46]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,22] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value="<"
      value[3]: Whitespace[15,16] value=" "
      value[4]: Dimension[16,21] name="px" value=600 integer name[19,21] value[16,19]
    prelude[2]: Whitespace[22,23] value=" "
    prelude[3]: Ident[23,26] value="and"
    prelude[4]: Whitespace[26,27] value=" "
    prelude[5]: SimpleBlock[27,43] value="("
      value[0]: Ident[28,34] value="height"
      value[1]: Whitespace[34,35] value=" "
      value[2]: Delim[35,36] value="<"
      value[3]: Whitespace[36,37] value=" "
      value[4]: Dimension[37,42] name="px" value=600 integer name[40,42] value[37,40]
    prelude[6]: Whitespace[43,44] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (width < 600px) and (height < 600px) {
}

```

## prints {"mode":"copy"}: code

```
@media (width < 600px) and (height < 600px) {}
```
