## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[18,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,17] value="spelling-error"
    prelude[4]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
a::spelling-error {
}

```

## prints {"mode":"copy"}: code

```
a::spelling-error { }
```
