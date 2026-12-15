## tokenizes: tokens

```
ident[0,1] whitespace[1,3] left-curly-bracket[3,4] right-curly-bracket[4,5] whitespace[5,7] ident[7,8] whitespace[8,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules[0]: QualifiedRule[0,5] block[3,5]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,3] value="\r\n"
  rules[1]: QualifiedRule[7,12] block[10,12]
    prelude[0]: Ident[7,8] value="a"
    prelude[1]: Whitespace[8,10] value="\r\n"
```

## prints {"mode":"beautify"}: code

```
b {
}
a {
}

```

## prints {"mode":"copy"}: code

```
"b\r\n{}\r\na\r\n{}"
```
