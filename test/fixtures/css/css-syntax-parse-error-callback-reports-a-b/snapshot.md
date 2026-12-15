## tokenizes: tokens

```
ident[0,1] right-curly-bracket[1,2] ident[2,3] left-curly-bracket[3,4] right-curly-bracket[4,5] end=5
```

## parses: tree

```
Stylesheet[0,5]
  rules: QualifiedRule[0,5] block[3,5]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: RightCurlyBracket[1,2] value="}"
    prelude[2]: Ident[2,3] value="b"
```

## parses: errors

```
warning[1,2]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a}b {
}

```

## prints {"mode":"copy"}: code

```
a}b{}
```
