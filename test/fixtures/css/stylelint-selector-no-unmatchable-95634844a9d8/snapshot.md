## tokenizes: tokens

```
colon[0,1] ident[1,9] colon[9,10] ident[10,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,9] value="any-link"
    prelude[2]: Colon[9,10] value=":"
    prelude[3]: Ident[10,17] value="checked"
    prelude[4]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
:any-link:checked {
}

```

## prints {"mode":"copy"}: code

```
:any-link:checked {}
```
