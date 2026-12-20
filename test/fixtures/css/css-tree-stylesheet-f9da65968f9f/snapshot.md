## tokenizes: tokens

```
dimension[0,4|0,2|2,4]number whitespace[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[5,7]
    prelude[0]: Dimension[0,4] name="px" value=0.1 name[2,4] value[0,2]
    prelude[1]: Whitespace[4,5] value=" "
```

## prints {"mode":"beautify"}: code

```
.1px {
}

```

## prints {"mode":"copy"}: code

```
.1px {}
```
