## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] dimension[13,17|13,15|15,17]integer whitespace[17,18] delim[18,19] whitespace[19,20] delim[20,21] number[21,22]integer right-parenthesis[22,23] right-curly-bracket[23,24] whitespace[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,28] colon[28,29] ident[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules[0]: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="width" name[2,7] value[8,23]
      value: Function[8,23] name="calc" name[8,12]
        value[0]: Dimension[13,17] name="px" value=10 integer name[15,17] value[13,15]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Delim[18,19] value="/"
        value[3]: Whitespace[19,20] value=" "
        value[4]: Delim[20,21] value="*"
        value[5]: Number[21,22] value=2 integer value[21,22]
  rules[1]: QualifiedRule[25,31] block[26,31]
    prelude: Ident[25,26] value="b"
    declarations: Declaration[27,30] name="c" name[27,28] value[29,30]
      value: Ident[29,30] value="d"
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(10px / *2);
}
b {
  c: d;
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(10px/ *2)}b{c:d}
```

## prints {"mode":"copy"}: code

```
a{width:calc(10px / *2)} b{c:d}
```
