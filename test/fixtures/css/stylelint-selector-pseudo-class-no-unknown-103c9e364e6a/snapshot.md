## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] colon[7,8] colon[8,9] ident[9,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[16,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="hover"
    prelude[3]: Colon[7,8] value=":"
    prelude[4]: Colon[8,9] value=":"
    prelude[5]: Ident[9,15] value="before"
    prelude[6]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
a:hover::before {
}

```

## prints {"mode":"copy"}: code

```
a:hover::before { }
```
