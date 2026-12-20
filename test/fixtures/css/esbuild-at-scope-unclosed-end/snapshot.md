## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,9] whitespace[9,10] left-parenthesis[10,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,26] colon[26,27] whitespace[27,28] ident[28,31] whitespace[31,32] right-curly-bracket[32,33] whitespace[33,34] right-curly-bracket[34,35] whitespace[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="scope" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,9] value="to"
    prelude[2]: Whitespace[9,10] value=" "
    prelude[3]: SimpleBlock[10,36] value="("
      value[0]: Ident[11,12] value="a"
      value[1]: Whitespace[12,13] value=" "
      value[2]: SimpleBlock[13,35] value="{"
        value[0]: Whitespace[14,15] value=" "
        value[1]: Ident[15,18] value="div"
        value[2]: Whitespace[18,19] value=" "
        value[3]: SimpleBlock[19,33] value="{"
          value[0]: Whitespace[20,21] value=" "
          value[1]: Ident[21,26] value="color"
          value[2]: Colon[26,27] value=":"
          value[3]: Whitespace[27,28] value=" "
          value[4]: Ident[28,31] value="red"
          value[5]: Whitespace[31,32] value=" "
        value[4]: Whitespace[33,34] value=" "
      value[3]: Whitespace[35,36] value="\n"
```

## prints {"mode":"beautify"}: code

```
@scope to (a {div {color: red}});

```

## prints {"mode":"minify"}: code

```
@scope to (a{div{color: red}});
```

## prints {"mode":"copy"}: code

```
@scope to (a { div { color: red } }

```
