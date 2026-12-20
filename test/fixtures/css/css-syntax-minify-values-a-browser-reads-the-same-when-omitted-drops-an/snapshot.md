## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer delim[7,8] ident[8,17] semicolon[17,18] ident[18,21] colon[21,22] number[22,23]integer right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="--l" important name[2,5] value[6,7]
      value: Number[6,7] value=1 integer value[6,7]
    declarations[1]: Declaration[18,23] name="--l" name[18,21] value[22,23]
      value: Number[22,23] value=2 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  --l: 1 !important;
  --l: 2;
}

```

## prints {"mode":"minify"}: code

```
a{--l:1!important;--l:2}
```

## prints {"mode":"copy"}: code

```
a{--l:1!important;--l:2}
```
