## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer right-curly-bracket[7,8] ident[8,9] colon[9,10] function[10,20|10,19] ident[20,22] right-parenthesis[22,23] left-curly-bracket[23,24] ident[24,27] colon[27,28] number[28,29]integer right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules[0]: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
  rules[1]: QualifiedRule[8,30] block[23,30]
    prelude[0]: Ident[8,9] value="b"
    prelude[1]: Colon[9,10] value=":"
    prelude[2]: Function[10,23] name="nth-child" name[10,19]
      value: Ident[20,22] value="n2"
    declarations: Declaration[24,29] name="top" name[24,27] value[28,29]
      value: Number[28,29] value=0 integer value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
}
b:nth-child(n2) {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{top:0}b:nth-child(n2){top:0}
```

## prints {"mode":"copy"}: code

```
a{top:0}b:nth-child(n2){top:0}
```
