## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,8] comment[8,25|10,23|8,10]/* whitespace[25,29] ident[29,30] whitespace[30,32] left-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: QualifiedRule[29,34] block[32,34]
    prelude[0]: Ident[29,30] value="a"
    prelude[1]: Whitespace[30,32] value="\r\n"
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
"b {}\r\n\r\n/* comment here*/\r\n\r\na\r\n{}"
```
