## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,8] whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[9,11]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,8] value="after"
    prelude[4]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
a::after {
}

```

## prints {"mode":"copy"}: code

```
a::after {}
```
