## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,37] right-curly-bracket[37,38] right-curly-bracket[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,47] colon[47,48] number[48,49]integer right-curly-bracket[49,50] whitespace[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules[0]: AtRule[0,39] name="media" name[1,6] block[12,39]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRule[13,25] block[14,25]
      prelude: Ident[13,14] value="x"
      declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
        value: Ident[21,24] value="red"
    rules[1]: QualifiedRule[25,38] block[26,38]
      prelude: Ident[25,26] value="y"
      declarations: Declaration[27,37] name="color" name[27,32] value[33,37]
        value: Ident[33,37] value="blue"
  rules[1]: QualifiedRule[39,50] block[40,50]
    prelude: Ident[39,40] value="z"
    declarations: Declaration[41,49] name="margin" name[41,47] value[48,49]
      value: Number[48,49] value=0 integer value[48,49]
```

## prints {"mode":"beautify"}: code

```
@media print {
  x {
    color: red;
  }
  y {
    color: blue;
  }
}
z {
  margin: 0;
}

```

## prints {"mode":"minify"}: code

```
@media print{x{color:red}y{color:blue}}z{margin:0}
```

## prints {"mode":"copy"}: code

```
@media print{x{color:red}y{color:blue}}z{margin:0}

```
