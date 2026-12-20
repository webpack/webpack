## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,30] semicolon[30,31] ident[31,35] colon[35,36] number[36,37]integer right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules[0]: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,17] name="top" name[12,15] value[16,17]
      value: Number[16,17] value=0 integer value[16,17]
  rules[1]: QualifiedRule[18,38] block[19,38]
    prelude: Ident[18,19] value="a"
    declarations[0]: Declaration[20,30] name="color" name[20,25] value[26,30]
      value: Ident[26,30] value="blue"
    declarations[1]: Declaration[31,37] name="left" name[31,35] value[36,37]
      value: Number[36,37] value=0 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  top: 0;
}
a {
  color: blue;
  left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{color:blue;top:0;left:0}
```

## prints {"mode":"copy"}: code

```
a{color:red;top:0}a{color:blue;left:0}
```
