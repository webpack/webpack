## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer delim[7,8] ident[8,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="--l" important name[2,5] value[6,7]
      value: Number[6,7] value=2 integer value[6,7]
```

## prints {"mode":"beautify"}: code

```
a {
  --l: 2 !important;
}

```

## prints {"mode":"minify"}: code

```
a{--l:2!important}
```

## prints {"mode":"copy"}: code

```
a{--l:2!important}
```
