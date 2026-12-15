## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,13] colon[13,14] whitespace[14,15] percentage[15,19|15,18]integer whitespace[19,20] right-curly-bracket[20,21] whitespace[21,22] ident[22,27] colon[27,28] whitespace[28,29] ident[29,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,21] block[6,21]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      declarations: Declaration[8,20] name="width" name[8,13] value[15,19]
        value: Percentage[15,19] value=100 integer value[15,18]
    declarations: Declaration[22,32] name="color" name[22,27] value[29,32]
      value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    width: 100%;
  }
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{b{width:100%}color:red}
```

## prints {"mode":"copy"}: code

```
a { b { width: 100% } color: red; }
```
