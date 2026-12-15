## tokenizes: tokens

```
colon[0,1] ident[1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[7,10]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,6] value="modal"
    prelude[2]: Whitespace[6,7] value=" "
```

## prints {"mode":"beautify"}: code

```
:modal {
}

```

## prints {"mode":"copy"}: code

```
:modal { }
```
