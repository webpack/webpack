## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,10] comment[10,24|12,22|10,12]/* end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
}

/** comment */

```

## prints {"mode":"copy"}: code

```
"a {}\r\n\r\n\r\n/** comment */"
```
