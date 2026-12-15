## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[25,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,24] value="not-my-pseudo-element"
    prelude[4]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
a::not-my-pseudo-element {
}

```

## prints {"mode":"copy"}: code

```
a::not-my-pseudo-element {}
```
