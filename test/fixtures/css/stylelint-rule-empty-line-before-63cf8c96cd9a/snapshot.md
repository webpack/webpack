## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,10] ident[10,11] whitespace[11,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: QualifiedRule[10,15] block[13,15]
    prelude[0]: Ident[10,11] value="a"
    prelude[1]: Whitespace[11,13] value="\r\n"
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
"b {}\t\r\n\r\n\ta\r\n{}"
```
