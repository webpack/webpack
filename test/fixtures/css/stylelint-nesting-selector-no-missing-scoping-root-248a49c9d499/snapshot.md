## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] delim[5,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] whitespace[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[2,11]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,9] block[7,9]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Delim[5,6] value="&"
      prelude[2]: Whitespace[6,7] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  && {
  }
}

```

## prints {"mode":"copy"}: code

```
a { && {} }
```
