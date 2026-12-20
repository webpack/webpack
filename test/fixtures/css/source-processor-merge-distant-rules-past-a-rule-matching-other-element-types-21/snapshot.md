## tokenizes: tokens

```
ident[0,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] ident[13,14] left-square-bracket[14,15] ident[15,20] delim[20,21] string[21,27|22,26] right-square-bracket[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,39] right-curly-bracket[39,40] ident[40,42] left-curly-bracket[42,43] ident[43,48] colon[48,49] ident[49,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude: Ident[0,2] value="h1"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,40] block[28,40]
    prelude[0]: Ident[13,14] value="p"
    prelude[1]: SimpleBlock[14,28] value="["
      value[0]: Ident[15,20] value="title"
      value[1]: Delim[20,21] value="="
      value[2]: String[21,27] value="a h2" value[22,26]
    declarations: Declaration[29,39] name="color" name[29,34] value[35,39]
      value: Ident[35,39] value="blue"
  rules[2]: QualifiedRule[40,53] block[42,53]
    prelude: Ident[40,42] value="h2"
    declarations: Declaration[43,52] name="color" name[43,48] value[49,52]
      value: Ident[49,52] value="red"
```

## prints {"mode":"beautify"}: code

```
h1 {
  color: red;
}
p[title="a h2"] {
  color: blue;
}
h2 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1{color:red}p[title="a h2"]{color:blue}h2{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
h1,h2{color:red}p[title="a h2"]{color:blue}
```

## prints {"mode":"copy"}: code

```
h1{color:red}p[title="a h2"]{color:blue}h2{color:red}
```
