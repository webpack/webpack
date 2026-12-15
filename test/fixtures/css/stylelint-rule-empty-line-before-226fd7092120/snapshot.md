## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,9] ident[9,10] whitespace[10,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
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
"b {}\r\n\r\n\ta\r\n{}"
```
