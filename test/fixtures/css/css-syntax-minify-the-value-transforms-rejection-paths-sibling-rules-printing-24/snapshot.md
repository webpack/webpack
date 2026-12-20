## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] left-curly-bracket[7,8] ident[8,11] colon[11,12] number[12,13]integer right-curly-bracket[13,14] ident[14,15] colon[15,16] ident[16,21] left-curly-bracket[21,22] ident[22,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules[0]: QualifiedRule[0,14] block[7,14]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="hover"
    declarations: Declaration[8,13] name="top" name[8,11] value[12,13]
      value: Number[12,13] value=0 integer value[12,13]
  rules[1]: QualifiedRule[14,28] block[21,28]
    prelude[0]: Ident[14,15] value="b"
    prelude[1]: Colon[15,16] value=":"
    prelude[2]: Ident[16,21] value="hover"
    declarations: Declaration[22,27] name="top" name[22,25] value[26,27]
      value: Number[26,27] value=0 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a:hover {
  top: 0;
}
b:hover {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a:hover,b:hover{top:0}
```

## prints {"mode":"copy"}: code

```
a:hover{top:0}b:hover{top:0}
```
