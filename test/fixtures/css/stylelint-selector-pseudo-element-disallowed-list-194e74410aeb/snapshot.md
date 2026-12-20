## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[30,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,29] value="THEIR-other-pseudo-element"
    prelude[4]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
a::their-other-pseudo-element {
}

```

## prints {"mode":"copy"}: code

```
a::THEIR-other-pseudo-element {}
```
