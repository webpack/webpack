## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,13] comment[13,17|15,15|13,15]/* left-parenthesis[17,18] ident[18,25] colon[25,26] ident[26,30] right-parenthesis[30,31] left-curly-bracket[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] ident[40,43] right-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="supports" name[1,9] block[31,45]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,13] value="not"
    prelude[2]: SimpleBlock[17,31] value="("
      value[0]: Ident[18,25] value="display"
      value[1]: Colon[25,26] value=":"
      value[2]: Ident[26,30] value="grid"
    rules: QualifiedRule[32,44] block[33,44]
      prelude: Ident[32,33] value="a"
      declarations: Declaration[34,43] name="color" name[34,39] value[40,43]
        value: Ident[40,43] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports not/**/(display: grid) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports not/**/(display:grid){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports not/**/(display:grid){a{color:red}}
```
