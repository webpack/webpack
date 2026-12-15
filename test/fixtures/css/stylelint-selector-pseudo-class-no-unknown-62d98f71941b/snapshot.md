## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[10,13]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,9] value="UNKNOWN"
    prelude[3]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
a:unknown {
}

```

## prints {"mode":"copy"}: code

```
a:UNKNOWN { }
```
