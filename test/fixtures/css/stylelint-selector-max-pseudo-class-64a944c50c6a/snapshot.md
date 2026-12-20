## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] ident[3,4] colon[4,5] ident[5,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value="\n"
    prelude[3]: Ident[3,4] value="a"
    prelude[4]: Colon[4,5] value=":"
    prelude[5]: Ident[5,16] value="first-child"
    prelude[6]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
a,
a:first-child {
}

```

## prints {"mode":"copy"}: code

```
a,
a:first-child {}
```
