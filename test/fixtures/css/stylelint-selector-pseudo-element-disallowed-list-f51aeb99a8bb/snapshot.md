## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[24,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,23] value="their-pseudo-element"
    prelude[4]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
a::their-pseudo-element {
}

```

## prints {"mode":"copy"}: code

```
a::their-pseudo-element {}
```
