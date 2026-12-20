## tokenizes: tokens

```
ident[0,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[7,9]
    prelude[0]: Ident[0,6] value="HGrOuP"
    prelude[1]: Whitespace[6,7] value=" "
```

## prints {"mode":"beautify"}: code

```
HGrOuP {
}

```

## prints {"mode":"copy"}: code

```
HGrOuP {}
```
