## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,13] colon[13,14] whitespace[14,15] ident[15,18] semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[2,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,21] block[6,21]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      declarations: Declaration[8,18] name="color" name[8,13] value[15,18]
        value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{color:red}}
```

## prints {"mode":"copy"}: code

```
a { b { color: red; } }
```
