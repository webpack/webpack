## tokenizes: tokens

```
delim[0,1] ident[1,6] left-square-bracket[6,7] ident[7,13] right-square-bracket[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[15,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    prelude[2]: SimpleBlock[6,14] value="["
      value: Ident[7,13] value="target"
    prelude[3]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
.class[target] {
}

```

## prints {"mode":"copy"}: code

```
.class[target] { }
```
