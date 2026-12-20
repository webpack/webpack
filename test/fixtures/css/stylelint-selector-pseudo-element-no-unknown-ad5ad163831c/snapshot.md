## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] colon[7,8] colon[8,9] ident[9,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[17,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="hover"
    prelude[3]: Colon[7,8] value=":"
    prelude[4]: Colon[8,9] value=":"
    prelude[5]: Ident[9,16] value="element"
    prelude[6]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
a:hover::element {
}

```

## prints {"mode":"copy"}: code

```
a:hover::element { }
```
