## tokenizes: tokens

```
colon[0,1] ident[1,8] whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[9,11]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,8] value="slotted"
    prelude[2]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
:slotted {
}

```

## prints {"mode":"copy"}: code

```
:slotted {}
```
