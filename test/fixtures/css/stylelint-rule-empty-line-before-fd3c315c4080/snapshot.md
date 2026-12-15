## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,8] comment[8,25|10,23|8,10]/* whitespace[25,27] ident[27,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: QualifiedRule[27,31] block[29,31]
    prelude[0]: Ident[27,28] value="a"
    prelude[1]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
b {
}

/* comment here*/
a {
}

```

## prints {"mode":"copy"}: code

```
"b {}\r\n\r\n/* comment here*/\r\na {}"
```
