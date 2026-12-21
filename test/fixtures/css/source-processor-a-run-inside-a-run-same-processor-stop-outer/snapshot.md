## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] whitespace[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules[0]: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,17] name="top" name[12,15] value[16,17]
      value: Number[16,17] value=0 integer value[16,17]
  rules[1]: QualifiedRule[18,27] block[19,27]
    prelude: Ident[18,19] value="b"
    declarations: Declaration[20,26] name="left" name[20,24] value[25,26]
      value: Number[25,26] value=0 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  top: 0;
}
b {
  left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;top:0}b{left:0}
```

## prints {"mode":"copy"}: code

```
a{color:red;top:0}b{left:0}

```

## prints {"visit":{"types":["Declaration"],"fields":["source"],"exit":false,"at":[{"type":"Declaration","do":"stop"}]}}: visits

```
Declaration[2,11] source="color:red" !stop
```
