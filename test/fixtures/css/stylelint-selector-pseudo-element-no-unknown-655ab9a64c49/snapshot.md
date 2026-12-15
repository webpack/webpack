## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[19,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,18] value="MY-other-pseudo"
    prelude[4]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
a::my-other-pseudo {
}

```

## prints {"mode":"copy"}: code

```
a::MY-other-pseudo { }
```
