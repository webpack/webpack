## tokenizes: tokens

```
whitespace[0,1] delim[1,2] ident[2,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[1,10] block[8,10]
    prelude[0]: Delim[1,2] value="."
    prelude[1]: Ident[2,7] value="class"
    prelude[2]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
.class {
}

```

## prints {"mode":"copy"}: code

```

.class {}
```
