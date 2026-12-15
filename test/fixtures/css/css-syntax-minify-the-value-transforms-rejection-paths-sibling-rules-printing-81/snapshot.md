## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer right-curly-bracket[7,8] ident[8,9] colon[9,10] ident[10,19] left-curly-bracket[19,20] ident[20,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules[0]: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
  rules[1]: QualifiedRule[8,26] block[19,26]
    prelude[0]: Ident[8,9] value="b"
    prelude[1]: Colon[9,10] value=":"
    prelude[2]: Ident[10,19] value="nth-child"
    declarations: Declaration[20,25] name="top" name[20,23] value[24,25]
      value: Number[24,25] value=0 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
}
b:nth-child {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{top:0}b:nth-child{top:0}
```

## prints {"mode":"copy"}: code

```
a{top:0}b:nth-child{top:0}
```
