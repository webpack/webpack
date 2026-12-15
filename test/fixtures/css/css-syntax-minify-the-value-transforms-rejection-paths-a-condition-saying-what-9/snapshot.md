## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-parenthesis[15,16] ident[16,25] colon[25,26] dimension[26,31|26,29|29,31]integer right-parenthesis[31,32] left-curly-bracket[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,40] colon[40,41] ident[41,44] right-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="media" name[1,6] block[32,46]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Ident[11,14] value="and"
    prelude[4]: Whitespace[14,15] value=" "
    prelude[5]: SimpleBlock[15,32] value="("
      value[0]: Ident[16,25] value="min-width"
      value[1]: Colon[25,26] value=":"
      value[2]: Dimension[26,31] name="px" value=100 integer name[29,31] value[26,29]
    rules: QualifiedRule[33,45] block[34,45]
      prelude: Ident[33,34] value="a"
      declarations: Declaration[35,44] name="color" name[35,40] value[41,44]
        value: Ident[41,44] value="red"
```

## prints {"mode":"beautify"}: code

```
@media all and (min-width: 100px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=100px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media all and (min-width:100px){a{color:red}}
```
