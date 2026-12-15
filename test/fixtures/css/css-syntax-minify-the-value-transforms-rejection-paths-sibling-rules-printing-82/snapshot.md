## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer right-curly-bracket[7,8] colon[8,9] colon[9,10] ident[10,26] left-curly-bracket[26,27] ident[27,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules[0]: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
  rules[1]: QualifiedRule[8,33] block[26,33]
    prelude[0]: Colon[8,9] value=":"
    prelude[1]: Colon[9,10] value=":"
    prelude[2]: Ident[10,26] value="-moz-placeholder"
    declarations: Declaration[27,32] name="top" name[27,30] value[31,32]
      value: Number[31,32] value=0 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
}
::-moz-placeholder {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{top:0}::-moz-placeholder{top:0}
```

## prints {"mode":"copy"}: code

```
a{top:0}::-moz-placeholder{top:0}
```
