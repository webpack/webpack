## tokenizes: tokens

```
ident[0,1] whitespace[1,3] left-curly-bracket[3,4] right-curly-bracket[4,5] whitespace[5,12] ident[12,13] whitespace[13,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules[0]: QualifiedRule[0,5] block[3,5]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,3] value="\r\n"
  rules[1]: QualifiedRule[12,17] block[15,17]
    prelude[0]: Ident[12,13] value="a"
    prelude[1]: Whitespace[13,15] value="\r\n"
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
"b\r\n{}\r\n  \t\r\na\r\n{}"
```
