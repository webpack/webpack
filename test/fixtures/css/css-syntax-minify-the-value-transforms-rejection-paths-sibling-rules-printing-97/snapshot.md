## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,8] left-curly-bracket[8,9] ident[9,12] colon[12,13] number[13,14]integer right-curly-bracket[14,15] ident[15,16] colon[16,17] ident[17,23] left-curly-bracket[23,24] ident[24,27] colon[27,28] number[28,29]integer right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules[0]: QualifiedRule[0,15] block[8,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,8] value="future"
    declarations: Declaration[9,14] name="top" name[9,12] value[13,14]
      value: Number[13,14] value=0 integer value[13,14]
  rules[1]: QualifiedRule[15,30] block[23,30]
    prelude[0]: Ident[15,16] value="b"
    prelude[1]: Colon[16,17] value=":"
    prelude[2]: Ident[17,23] value="future"
    declarations: Declaration[24,29] name="top" name[24,27] value[28,29]
      value: Number[28,29] value=0 integer value[28,29]
```

## prints {"mode":"beautify"}: code

```
a:future {
  top: 0;
}
b:future {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a:future{top:0}b:future{top:0}
```

## prints {"mode":"copy"}: code

```
a:future{top:0}b:future{top:0}
```
