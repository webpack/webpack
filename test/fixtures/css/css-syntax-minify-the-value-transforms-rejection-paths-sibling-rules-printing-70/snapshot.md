## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer right-curly-bracket[7,8] ident[8,9] colon[9,10] colon[10,11] ident[11,15] left-curly-bracket[15,16] ident[16,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules[0]: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
  rules[1]: QualifiedRule[8,22] block[15,22]
    prelude[0]: Ident[8,9] value="b"
    prelude[1]: Colon[9,10] value=":"
    prelude[2]: Colon[10,11] value=":"
    prelude[3]: Ident[11,15] value="part"
    declarations: Declaration[16,21] name="top" name[16,19] value[20,21]
      value: Number[20,21] value=0 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
}
b::part {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{top:0}b::part{top:0}
```

## prints {"mode":"copy"}: code

```
a{top:0}b::part{top:0}
```
