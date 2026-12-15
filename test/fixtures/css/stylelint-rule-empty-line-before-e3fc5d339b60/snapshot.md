## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,9] ident[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: QualifiedRule[9,13] block[11,13]
    prelude[0]: Ident[9,10] value="a"
    prelude[1]: Whitespace[10,11] value=" "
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
"b {}\r\n\r\n\ta {}"
```
