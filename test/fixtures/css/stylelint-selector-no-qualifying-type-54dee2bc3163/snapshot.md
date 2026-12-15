## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] delim[9,10] delim[10,11] ident[11,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[7,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    prelude[2]: Whitespace[6,7] value=" "
    rules: QualifiedRule[9,23] block[21,23]
      prelude[0]: Delim[9,10] value="&"
      prelude[1]: Delim[10,11] value="."
      prelude[2]: Ident[11,20] value="class-two"
      prelude[3]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
.class {
  &.class-two {
  }
}

```

## prints {"mode":"copy"}: code

```
.class { &.class-two {} }
```
