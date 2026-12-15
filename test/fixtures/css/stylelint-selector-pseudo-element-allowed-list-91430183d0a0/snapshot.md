## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[15,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,14] value="focus-inner"
    prelude[4]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
a::focus-inner {
}

```

## prints {"mode":"copy"}: code

```
a::focus-inner {}
```
