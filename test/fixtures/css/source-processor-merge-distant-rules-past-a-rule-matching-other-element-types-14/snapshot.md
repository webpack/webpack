## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] ident[13,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] right-curly-bracket[26,27] ident[27,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] ident[36,40] right-curly-bracket[40,41] at-keyword[41,47|42,47] whitespace[47,48] ident[48,53] left-curly-bracket[53,54] ident[54,56] left-curly-bracket[56,57] ident[57,62] colon[62,63] ident[63,66] right-curly-bracket[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules[0]: AtRule[0,27] name="media" name[1,6] block[12,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules: QualifiedRule[13,26] block[15,26]
      prelude: Ident[13,15] value="h1"
      declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
        value: Ident[22,25] value="red"
  rules[1]: QualifiedRule[27,41] block[29,41]
    prelude: Ident[27,29] value="h2"
    declarations: Declaration[30,40] name="color" name[30,35] value[36,40]
      value: Ident[36,40] value="blue"
  rules[2]: AtRule[41,68] name="media" name[42,47] block[53,68]
    prelude[0]: Whitespace[47,48] value=" "
    prelude[1]: Ident[48,53] value="print"
    rules: QualifiedRule[54,67] block[56,67]
      prelude: Ident[54,56] value="h2"
      declarations: Declaration[57,66] name="color" name[57,62] value[63,66]
        value: Ident[63,66] value="red"
```

## prints {"mode":"beautify"}: code

```
@media print {
  h1 {
    color: red;
  }
}
h2 {
  color: blue;
}
@media print {
  h2 {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{h1{color:red}}h2{color:blue}@media print{h2{color:red}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@media print{h1{color:red}}h2{color:blue}@media print{h2{color:red}}
```

## prints {"mode":"copy"}: code

```
@media print{h1{color:red}}h2{color:blue}@media print{h2{color:red}}
```
