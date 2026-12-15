## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] function[11,17|11,16] ident[17,20] colon[20,21] whitespace[21,22] dimension[22,30|22,28|28,30]number right-parenthesis[30,31] left-curly-bracket[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] ident[40,43] right-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="container" name[1,10] block[31,45]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Function[11,31] name="style" name[11,16]
      value[0]: Ident[17,20] value="--x"
      value[1]: Colon[20,21] value=":"
      value[2]: Whitespace[21,22] value=" "
      value[3]: Dimension[22,30] name="px" value=480 name[28,30] value[22,28]
    rules: QualifiedRule[32,44] block[33,44]
      prelude: Ident[32,33] value="a"
      declarations: Declaration[34,43] name="color" name[34,39] value[40,43]
        value: Ident[40,43] value="red"
```

## prints {"mode":"beautify"}: code

```
@container style(--x: 0480.0px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@container style(--x: 0480.0px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@container style(--x: 0480.0px){a{color:red}}
```
