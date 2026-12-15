## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,7] comment[7,21|9,19|7,9]/* end=21
```

## parses: tree

```
Stylesheet[0,21]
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
"a {}\n\r\n/** comment */"
```
