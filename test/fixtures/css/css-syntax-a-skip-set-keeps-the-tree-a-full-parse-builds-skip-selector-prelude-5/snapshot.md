## tokenizes: tokens

```
ident[0,3] whitespace[3,4] colon[4,5] left-curly-bracket[5,6] ident[6,7] colon[7,8] number[8,9]integer right-curly-bracket[9,10] ident[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[10,13] block[11,13]
    prelude: Ident[10,11] value="b"
```

## prints {"mode":"beautify"}: code

```
b {
}

```

## prints {"mode":"copy"}: code

```
--a :{x:1}b{}
```
