## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[17,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,16] value="not-my-pseudo"
    prelude[4]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
a::not-my-pseudo {
}

```

## prints {"mode":"copy"}: code

```
a::not-my-pseudo { }
```
