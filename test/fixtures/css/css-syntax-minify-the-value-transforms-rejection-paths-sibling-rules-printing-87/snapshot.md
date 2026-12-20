## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer right-curly-bracket[7,8] ident[8,9] colon[9,10] function[10,20|10,19] number[20,21]integer whitespace[21,22] ident[22,23] right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,28] colon[28,29] number[29,30]integer right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules[0]: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
  rules[1]: QualifiedRule[8,31] block[24,31]
    prelude[0]: Ident[8,9] value="b"
    prelude[1]: Colon[9,10] value=":"
    prelude[2]: Function[10,24] name="nth-child" name[10,19]
      value[0]: Number[20,21] value=3 integer value[20,21]
      value[1]: Whitespace[21,22] value=" "
      value[2]: Ident[22,23] value="n"
    declarations: Declaration[25,30] name="top" name[25,28] value[29,30]
      value: Number[29,30] value=0 integer value[29,30]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
}
b:nth-child(3 n) {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{top:0}b:nth-child(3 n){top:0}
```

## prints {"mode":"copy"}: code

```
a{top:0}b:nth-child(3 n){top:0}
```
