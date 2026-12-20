## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] ident[11,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,25] colon[25,26] whitespace[26,27] ident[27,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,33] name="media" name[5,10] block[18,33]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: Ident[11,17] value="screen"
      prelude[2]: Whitespace[17,18] value=" "
      declarations: Declaration[20,30] name="color" name[20,25] value[27,30]
        value: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  @media screen {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{@media screen{color:red}}
```

## prints {"mode":"copy"}: code

```
a { @media screen { color: red; } }
```
