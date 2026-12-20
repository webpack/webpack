## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[11,14]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,10] value="element"
    prelude[4]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
a::element {
}

```

## prints {"mode":"copy"}: code

```
a::element { }
```
