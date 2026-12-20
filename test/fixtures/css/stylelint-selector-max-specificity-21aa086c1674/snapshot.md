## tokenizes: tokens

```
delim[0,1] ident[1,3] whitespace[3,4] ident[4,8] whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[9,11]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="ab"
    prelude[2]: Whitespace[3,4] value=" "
    prelude[3]: Ident[4,8] value="span"
    prelude[4]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
.ab span {
}

```

## prints {"mode":"copy"}: code

```
.ab span {}
```
