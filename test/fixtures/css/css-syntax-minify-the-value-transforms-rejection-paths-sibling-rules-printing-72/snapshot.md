## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer right-curly-bracket[7,8] ident[8,9] colon[9,10] function[10,20|10,19] ident[20,24] right-parenthesis[24,25] left-curly-bracket[25,26] ident[26,29] colon[29,30] number[30,31]integer right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules[0]: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
  rules[1]: QualifiedRule[8,32] block[25,32]
    prelude[0]: Ident[8,9] value="b"
    prelude[1]: Colon[9,10] value=":"
    prelude[2]: Function[10,25] name="nth-child" name[10,19]
      value: Ident[20,24] value=" odd"
    declarations: Declaration[26,31] name="top" name[26,29] value[30,31]
      value: Number[30,31] value=0 integer value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
}
b:nth-child( odd) {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{top:0}b:nth-child( odd){top:0}
```

## prints {"mode":"copy"}: code

```
a{top:0}b:nth-child( odd){top:0}
```
