## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] percentage[6,9|6,8]integer semicolon[9,10] ident[10,13] colon[13,14] percentage[14,17|14,16]integer right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,9] name="--l" name[2,5] value[6,9]
      value: Percentage[6,9] value=90 integer value[6,8]
    declarations[1]: Declaration[10,17] name="--l" name[10,13] value[14,17]
      value: Percentage[14,17] value=96 integer value[14,16]
```

## prints {"mode":"beautify"}: code

```
a {
  --l: 90%;
  --l: 96%;
}

```

## prints {"mode":"minify"}: code

```
a{--l:96%}
```

## prints {"mode":"copy"}: code

```
a{--l:90%;--l:96%}
```
