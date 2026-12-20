## tokenizes: tokens

```
ident[0,1] comma[1,2] ident[2,3] left-curly-bracket[3,4] ident[4,9] colon[9,10] ident[10,13] right-curly-bracket[13,14] ident[14,15] comma[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,21] colon[21,22] number[22,23]integer right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules[0]: QualifiedRule[0,14] block[3,14]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Ident[2,3] value="b"
    declarations: Declaration[4,13] name="color" name[4,9] value[10,13]
      value: Ident[10,13] value="red"
  rules[1]: QualifiedRule[14,24] block[17,24]
    prelude[0]: Ident[14,15] value="b"
    prelude[1]: Comma[15,16] value=","
    prelude[2]: Ident[16,17] value="a"
    declarations: Declaration[18,23] name="top" name[18,21] value[22,23]
      value: Number[22,23] value=0 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a,
b {
  color: red;
}
b,
a {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a,b{color:red;top:0}
```

## prints {"mode":"copy"}: code

```
a,b{color:red}b,a{top:0}
```
