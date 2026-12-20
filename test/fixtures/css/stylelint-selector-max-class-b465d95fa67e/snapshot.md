## tokenizes: tokens

```
delim[0,1] ident[1,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] delim[6,7] ident[7,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] whitespace[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[4,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="ab"
    prelude[2]: Whitespace[3,4] value=" "
    rules: QualifiedRule[6,12] block[10,12]
      prelude[0]: Delim[6,7] value="."
      prelude[1]: Ident[7,9] value="cd"
      prelude[2]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
.ab {
  .cd {
  }
}

```

## prints {"mode":"copy"}: code

```
.ab { .cd {} }
```
