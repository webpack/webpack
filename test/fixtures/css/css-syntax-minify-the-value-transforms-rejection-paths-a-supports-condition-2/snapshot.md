## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] ident[24,27] whitespace[27,28] left-parenthesis[28,29] ident[29,32] colon[32,33] dimension[33,36|33,34|34,36]integer right-parenthesis[36,37] left-curly-bracket[37,38] ident[38,39] left-curly-bracket[39,40] ident[40,45] colon[45,46] ident[46,49] right-curly-bracket[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: AtRule[0,51] name="supports" name[1,9] block[37,51]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    prelude[2]: Ident[24,27] value="and"
    prelude[3]: Whitespace[27,28] value=" "
    prelude[4]: SimpleBlock[28,37] value="("
      value[0]: Ident[29,32] value="gap"
      value[1]: Colon[32,33] value=":"
      value[2]: Dimension[33,36] name="px" value=1 integer name[34,36] value[33,34]
    rules: QualifiedRule[38,50] block[39,50]
      prelude: Ident[38,39] value="a"
      declarations: Declaration[40,49] name="color" name[40,45] value[46,49]
        value: Ident[46,49] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) and (gap: 1px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid)and (gap:1px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid)and (gap:1px){a{color:red}}
```
