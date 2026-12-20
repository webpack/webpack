## tokenizes: tokens

```
colon[0,1] ident[1,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,13] value="popover-open"
    prelude[2]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
:popover-open {
}

```

## prints {"mode":"copy"}: code

```
:popover-open {}
```
