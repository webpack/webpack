## tokenizes: tokens

```
ident[0,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: Ident[0,9] value="notmytype"
    prelude[1]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
notmytype {
}

```

## prints {"mode":"copy"}: code

```
notmytype {}
```
