## tokenizes: tokens

```
ident[0,14] delim[14,15] string[15,21|16,20] right-square-bracket[21,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[23,26]
    prelude[0]: Ident[0,14] value="data-something"
    prelude[1]: Delim[14,15] value="="
    prelude[2]: String[15,21] value="true" value[16,20]
    prelude[3]: RightSquareBracket[21,22] value="]"
    prelude[4]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
data-something="true"] {
}

```

## prints {"mode":"copy"}: code

```
data-something='true'] { }
```
