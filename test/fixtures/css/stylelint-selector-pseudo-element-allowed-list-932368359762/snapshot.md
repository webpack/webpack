## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[27,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,26] value="MY-other-pseudo-element"
    prelude[4]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
a::my-other-pseudo-element {
}

```

## prints {"mode":"copy"}: code

```
a::MY-other-pseudo-element {}
```
