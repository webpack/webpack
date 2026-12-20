## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,17] colon[17,18] ident[18,22] semicolon[22,23] ident[23,29] colon[29,30] number[30,31]integer semicolon[31,32] ident[32,37] colon[37,38] ident[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="colör" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,22] name="color" name[12,17] value[18,22]
      value: Ident[18,22] value="blue"
    declarations[2]: Declaration[23,31] name="margin" name[23,29] value[30,31]
      value: Number[30,31] value=0 integer value[30,31]
    declarations[3]: Declaration[32,39] name="colör" name[32,37] value[38,39]
      value: Ident[38,39] value="x"
```

## prints {"mode":"beautify"}: code

```
a {
  colör: red;
  color: blue;
  margin: 0;
  colör: x;
}

```

## prints {"mode":"minify"}: code

```
a{colör:red;color:blue;margin:0;colör:x}
```

## prints {"mode":"copy"}: code

```
a{colör:red;color:blue;margin:0;colör:x}
```
