## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] comment[5,18|7,16|5,7]/* whitespace[18,20] ident[20,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: QualifiedRule[20,24] block[22,24]
    prelude[0]: Ident[20,21] value="b"
    prelude[1]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
} /* comment */

b {
}

```

## prints {"mode":"copy"}: code

```
a {} /* comment */

b {}
```
