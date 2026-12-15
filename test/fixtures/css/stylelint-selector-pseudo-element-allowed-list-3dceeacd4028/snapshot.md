## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,13] value="not-before"
    prelude[4]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
a::not-before {
}

```

## prints {"mode":"copy"}: code

```
a::not-before {}
```
