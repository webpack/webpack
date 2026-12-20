## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer semicolon[7,8] ident[8,11] colon[11,12] number[12,13]integer delim[13,14] ident[14,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,7] name="--l" name[2,5] value[6,7]
      value: Number[6,7] value=1 integer value[6,7]
    declarations[1]: Declaration[8,23] name="--l" important name[8,11] value[12,13]
      value: Number[12,13] value=2 integer value[12,13]
```

## prints {"mode":"beautify"}: code

```
a {
  --l: 1;
  --l: 2 !important;
}

```

## prints {"mode":"minify"}: code

```
a{--l:2!important}
```

## prints {"mode":"copy"}: code

```
a{--l:1;--l:2!important}
```
