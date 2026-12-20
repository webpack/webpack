## tokenizes: tokens

```
colon[0,1] ident[1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[11,14]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,10] value="--heading"
    prelude[2]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
:--heading {
}

```

## prints {"mode":"copy"}: code

```
:--heading { }
```
