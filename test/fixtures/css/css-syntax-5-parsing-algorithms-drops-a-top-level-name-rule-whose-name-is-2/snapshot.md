## tokenizes: tokens

```
ident[0,5] colon[5,6] left-curly-bracket[6,7] ident[7,8] colon[8,9] number[9,10]integer right-curly-bracket[10,11] whitespace[11,12] ident[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[12,15] block[13,15]
    prelude: Ident[12,13] value="b"
```

## prints {"mode":"beautify"}: code

```
b {
}

```

## prints {"mode":"copy"}: code

```
\2d-a:{x:1} b{}
```
