## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] right-curly-bracket[7,8] whitespace[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[2,10]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,8] block[6,8]
      prelude[0]: Ident[4,5] value="B"
      prelude[1]: Whitespace[5,6] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  B {
  }
}

```

## prints {"mode":"copy"}: code

```
a { B {} }
```
