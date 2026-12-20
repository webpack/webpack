## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,15] right-curly-bracket[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules[0]: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[16,25] block[17,25]
    prelude: Ident[16,17] value="a"
    declarations: Declaration[18,24] name="left" name[18,22] value[23,24]
      value: Number[23,24] value=0 integer value[23,24]
```

## parses: errors

```
warning[15,16]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  top;
}
a {
  left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;top}a{left:0}
```

## prints {"mode":"copy"}: code

```
a{color:red;top}a{left:0}
```
