## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,10] ident[10,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: QualifiedRule[10,14] block[12,14]
    prelude[0]: Ident[10,11] value="a"
    prelude[1]: Whitespace[11,12] value=" "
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
"b {}\t\r\n\r\n\ta {}"
```
