## tokenizes: tokens

```
ident[0,1] whitespace[1,3] left-curly-bracket[3,4] right-curly-bracket[4,5] whitespace[5,9] ident[9,10] whitespace[10,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules[0]: QualifiedRule[0,5] block[3,5]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,3] value="\r\n"
  rules[1]: QualifiedRule[9,14] block[12,14]
    prelude[0]: Ident[9,10] value="a"
    prelude[1]: Whitespace[10,12] value="\r\n"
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
"b\r\n{}\r\n\r\na\r\n{}"
```
