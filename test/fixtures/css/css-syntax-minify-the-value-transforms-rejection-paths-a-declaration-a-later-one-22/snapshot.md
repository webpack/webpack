## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] semicolon[12,13] ident[13,16] colon[16,17] number[17,18]integer right-curly-bracket[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules[0]: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[13,18] name="top" name[13,16] value[17,18]
      value: Number[17,18] value=0 integer value[17,18]
  rules[1]: QualifiedRule[19,28] block[20,28]
    prelude: Ident[19,20] value="a"
    declarations: Declaration[21,27] name="left" name[21,25] value[26,27]
      value: Number[26,27] value=0 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  top: 0;
}
a {
  left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;top:0;left:0}
```

## prints {"mode":"copy"}: code

```
a{color:red;;top:0}a{left:0}
```
