## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] colon[4,5] number[5,6]integer right-curly-bracket[6,7] at-keyword[7,22|8,22] left-curly-bracket[22,23] ident[23,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] delim[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] at-keyword[34,49|35,49] left-curly-bracket[49,50] ident[50,51] colon[51,52] number[52,53]integer right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: QualifiedRule[0,7] block[2,7]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,6] name="x" name[3,4] value[5,6]
      value: Number[5,6] value=1 integer value[5,6]
  rules[1]: AtRule[7,27] name="starting-style" name[8,22] block[22,27]
    declarations: Declaration[23,26] name="y" name[23,24] value[25,26]
      value: Number[25,26] value=2 integer value[25,26]
  rules[2]: QualifiedRule[27,34] block[29,34]
    prelude[0]: Delim[27,28] value="."
    prelude[1]: Ident[28,29] value="a"
    declarations: Declaration[30,33] name="x" name[30,31] value[32,33]
      value: Number[32,33] value=1 integer value[32,33]
  rules[3]: AtRule[34,54] name="starting-style" name[35,49] block[49,54]
    declarations: Declaration[50,53] name="y" name[50,51] value[52,53]
      value: Number[52,53] value=2 integer value[52,53]
```

## prints {"mode":"beautify"}: code

```
.a {
  x: 1;
}
@starting-style {
  y: 2;
}
.a {
  x: 1;
}
@starting-style {
  y: 2;
}

```

## prints {"mode":"minify"}: code

```
@starting-style{y:2}.a{x:1}@starting-style{y:2}
```

## prints {"environment":{"browsers":["ie 9"]},"mergeDistantRules":true,"mode":"minify"}: code

```
@starting-style{y:2}.a{x:1}@starting-style{y:2}
```

## prints {"mode":"copy"}: code

```
.a{x:1}@starting-style{y:2}.a{x:1}@starting-style{y:2}
```
