## tokenizes: tokens

```
colon[0,1] ident[1,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[13,16]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,12] value="has-slotted"
    prelude[2]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
:has-slotted {
}

```

## prints {"mode":"copy"}: code

```
:has-slotted { }
```
