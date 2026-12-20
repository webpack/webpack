## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] ident[7,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[9,12]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    prelude[2]: Whitespace[6,7] value=" "
    prelude[3]: Ident[7,8] value="p"
    prelude[4]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
.class p {
}

```

## prints {"mode":"copy"}: code

```
.class p { }
```
