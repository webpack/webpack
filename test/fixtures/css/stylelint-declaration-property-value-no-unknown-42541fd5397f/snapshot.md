## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,22] whitespace[22,23] ident[23,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="font-family" name[4,15] value[17,33]
      value[0]: Ident[17,22] value="serif"
      value[1]: Whitespace[22,23] value=" "
      value[2]: Ident[23,33] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: serif sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:serif sans-serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: serif sans-serif; }
```
