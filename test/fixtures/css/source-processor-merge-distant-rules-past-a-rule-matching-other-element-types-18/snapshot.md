## tokenizes: tokens

```
ident[0,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] at-keyword[13,19|14,19] whitespace[19,20] ident[20,25] left-curly-bracket[25,26] ident[26,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,39] right-curly-bracket[39,40] right-curly-bracket[40,41] ident[41,43] left-curly-bracket[43,44] ident[44,49] colon[49,50] ident[50,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude: Ident[0,2] value="h1"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: AtRule[13,41] name="media" name[14,19] block[25,41]
    prelude[0]: Whitespace[19,20] value=" "
    prelude[1]: Ident[20,25] value="print"
    rules: QualifiedRule[26,40] block[28,40]
      prelude: Ident[26,28] value="h3"
      declarations: Declaration[29,39] name="color" name[29,34] value[35,39]
        value: Ident[35,39] value="blue"
  rules[2]: QualifiedRule[41,54] block[43,54]
    prelude: Ident[41,43] value="h2"
    declarations: Declaration[44,53] name="color" name[44,49] value[50,53]
      value: Ident[50,53] value="red"
```

## prints {"mode":"beautify"}: code

```
h1 {
  color: red;
}
@media print {
  h3 {
    color: blue;
  }
}
h2 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1{color:red}@media print{h3{color:blue}}h2{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
h1,h2{color:red}@media print{h3{color:blue}}
```

## prints {"mode":"copy"}: code

```
h1{color:red}@media print{h3{color:blue}}h2{color:red}
```
