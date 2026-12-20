## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-square-bracket[3,4] ident[4,9] right-square-bracket[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[11,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: SimpleBlock[3,10] value="["
      value: Ident[4,9] value="value"
    prelude[4]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
.a [value] {
}

```

## prints {"mode":"copy"}: code

```
.a [value] {}
```
