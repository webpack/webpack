## tokenizes: tokens

```
ident[0,5] colon[5,6] colon[6,7] ident[7,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[17,20]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Colon[6,7] value=":"
    prelude[3]: Ident[7,16] value="-moz-test"
    prelude[4]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
input::-moz-test {
}

```

## prints {"mode":"copy"}: code

```
input::-moz-test { }
```
