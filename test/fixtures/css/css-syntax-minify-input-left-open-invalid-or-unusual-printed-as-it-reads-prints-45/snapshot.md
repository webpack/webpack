## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] string[4,7|5,6] right-curly-bracket[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,13] colon[13,14] dimension[14,17|14,15|15,17]integer right-curly-bracket[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,21] colon[21,22] string[22,25|23,24] right-curly-bracket[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,31] colon[31,32] dimension[32,35|32,33|33,35]integer right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules[0]: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="b" name[2,3] value[4,7]
      value: String[4,7] value="x" value[5,6]
  rules[1]: QualifiedRule[8,18] block[9,18]
    prelude: Ident[8,9] value="a"
    declarations: Declaration[10,17] name="wih" name[10,13] value[14,17]
      value: Dimension[14,17] name="px" value=3 integer name[15,17] value[14,15]
  rules[2]: QualifiedRule[18,26] block[19,26]
    prelude: Ident[18,19] value="a"
    declarations: Declaration[20,25] name="b" name[20,21] value[22,25]
      value: String[22,25] value="x" value[23,24]
  rules[3]: QualifiedRule[26,36] block[27,36]
    prelude: Ident[26,27] value="a"
    declarations: Declaration[28,35] name="wih" name[28,31] value[32,35]
      value: Dimension[32,35] name="px" value=3 integer name[33,35] value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  b: "x";
}
a {
  wih: 3px;
}
a {
  b: "x";
}
a {
  wih: 3px;
}

```

## prints {"mode":"minify"}: code

```
a{b:"x";wih:3px}
```

## prints {"mode":"copy"}: code

```
a{b:"x"}a{wih:3px}a{b:"x"}a{wih:3px}
```
