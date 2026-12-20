## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[21,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,20] value="my-pseudo-element"
    prelude[4]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
a::my-pseudo-element {
}

```

## prints {"mode":"copy"}: code

```
a::my-pseudo-element {}
```
