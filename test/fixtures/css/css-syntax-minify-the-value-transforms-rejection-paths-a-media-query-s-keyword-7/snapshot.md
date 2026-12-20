## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] right-parenthesis[13,14] comment[14,18|16,16|14,16]/* ident[18,21] whitespace[21,22] left-parenthesis[22,23] ident[23,30] colon[30,31] ident[31,35] right-parenthesis[35,36] left-curly-bracket[36,37] ident[37,38] left-curly-bracket[38,39] ident[39,44] colon[44,45] ident[45,48] right-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,50] name="media" name[1,6] block[36,50]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value: Ident[8,13] value="hover"
    prelude[2]: Ident[18,21] value="and"
    prelude[3]: Whitespace[21,22] value=" "
    prelude[4]: SimpleBlock[22,36] value="("
      value[0]: Ident[23,30] value="pointer"
      value[1]: Colon[30,31] value=":"
      value[2]: Ident[31,35] value="fine"
    rules: QualifiedRule[37,49] block[38,49]
      prelude: Ident[37,38] value="a"
      declarations: Declaration[39,48] name="color" name[39,44] value[45,48]
        value: Ident[45,48] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (hover) /**/and (pointer: fine) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (hover)and (pointer:fine){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (hover)/**/and (pointer:fine){a{color:red}}
```
