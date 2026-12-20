## tokenizes: tokens

```
ident[0,5] colon[5,6] left-curly-bracket[6,7] ident[7,8] colon[8,9] number[9,10]integer right-curly-bracket[10,11] ident[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[11,14] block[12,14]
    prelude: Ident[11,12] value="b"
```

## prints {"mode":"beautify"}: code

```
b {
}

```

## prints {"mode":"copy"}: code

```
\2d-a:{x:1}b{}
```
