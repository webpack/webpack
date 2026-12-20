## tokenizes: tokens

```
ident[0,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,26] right-curly-bracket[26,27] ident[27,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] ident[36,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude: Ident[0,2] value="h1"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,27] block[15,27]
    prelude[0]: Delim[13,14] value="."
    prelude[1]: Ident[14,15] value="x"
    declarations: Declaration[16,26] name="color" name[16,21] value[22,26]
      value: Ident[22,26] value="blue"
  rules[2]: QualifiedRule[27,40] block[29,40]
    prelude: Ident[27,29] value="h2"
    declarations: Declaration[30,39] name="color" name[30,35] value[36,39]
      value: Ident[36,39] value="red"
```

## prints {"mode":"beautify"}: code

```
h1 {
  color: red;
}
.x {
  color: blue;
}
h2 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1{color:red}.x{color:blue}h2{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
h1{color:red}.x{color:blue}h2{color:red}
```

## prints {"mode":"copy"}: code

```
h1{color:red}.x{color:blue}h2{color:red}
```
