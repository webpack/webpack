## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[8,11]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="Hover"
    prelude[3]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
a:hover {
}

```

## prints {"mode":"copy"}: code

```
a:Hover { }
```
