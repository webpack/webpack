## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,23] colon[23,24] whitespace[24,25] ident[25,28] whitespace[28,29] right-curly-bracket[29,30] whitespace[30,31] right-curly-bracket[31,32] whitespace[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="scope" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,33] value="("
      value[0]: Ident[8,9] value="a"
      value[1]: Whitespace[9,10] value=" "
      value[2]: SimpleBlock[10,32] value="{"
        value[0]: Whitespace[11,12] value=" "
        value[1]: Ident[12,15] value="div"
        value[2]: Whitespace[15,16] value=" "
        value[3]: SimpleBlock[16,30] value="{"
          value[0]: Whitespace[17,18] value=" "
          value[1]: Ident[18,23] value="color"
          value[2]: Colon[23,24] value=":"
          value[3]: Whitespace[24,25] value=" "
          value[4]: Ident[25,28] value="red"
          value[5]: Whitespace[28,29] value=" "
        value[4]: Whitespace[30,31] value=" "
      value[3]: Whitespace[32,33] value="\n"
```

## prints {"mode":"beautify"}: code

```
@scope (a {div {color: red}});

```

## prints {"mode":"minify"}: code

```
@scope(a{div{color: red}});
```

## prints {"mode":"copy"}: code

```
@scope (a { div { color: red } }

```
