## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] delim[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[6,20]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,5] value="a"
    prelude[3]: Whitespace[5,6] value=" "
    rules: QualifiedRule[8,18] block[16,18]
      prelude[0]: Delim[8,9] value="&"
      prelude[1]: Delim[9,10] value="."
      prelude[2]: Ident[10,15] value="class"
      prelude[3]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
div a {
  &.class {
  }
}

```

## prints {"mode":"copy"}: code

```
div a { &.class {} }
```
