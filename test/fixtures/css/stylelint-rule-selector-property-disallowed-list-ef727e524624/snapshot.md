## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] whitespace[5,6] ident[6,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] ident[10,15] colon[15,16] whitespace[16,17] ident[17,20] semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,23] block[8,23]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Whitespace[5,6] value=" "
      prelude[2]: Ident[6,7] value="a"
      prelude[3]: Whitespace[7,8] value=" "
      declarations: Declaration[10,20] name="color" name[10,15] value[17,20]
        value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
b {
  & a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
b{& a{color:red}}
```

## prints {"mode":"copy"}: code

```
b { & a { color: red; } }
```
