## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] comment[5,18|7,16|5,7]/* end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
} /* comment */

```

## prints {"mode":"copy"}: code

```
a {} /* comment */
```
