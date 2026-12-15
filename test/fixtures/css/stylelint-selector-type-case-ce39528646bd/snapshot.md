## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] comment[3,16|5,14|3,5]/* whitespace[16,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[20,22]
    prelude[0]: Ident[0,1] value="A"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Whitespace[16,18] value="\n "
    prelude[4]: Ident[18,19] value="B"
    prelude[5]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
A, /*comments */
B {
}

```

## prints {"mode":"copy"}: code

```
A, /*comments */
 B {}
```
