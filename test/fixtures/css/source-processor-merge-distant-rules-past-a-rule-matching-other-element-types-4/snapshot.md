## tokenizes: tokens

```
ident[0,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] delim[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,25] right-curly-bracket[25,26] ident[26,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude: Ident[0,2] value="h1"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,26] block[14,26]
    prelude: Delim[13,14] value="*"
    declarations: Declaration[15,25] name="color" name[15,20] value[21,25]
      value: Ident[21,25] value="blue"
  rules[2]: QualifiedRule[26,39] block[28,39]
    prelude: Ident[26,28] value="h2"
    declarations: Declaration[29,38] name="color" name[29,34] value[35,38]
      value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
h1 {
  color: red;
}
* {
  color: blue;
}
h2 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1{color:red}*{color:blue}h2{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
h1{color:red}*{color:blue}h2{color:red}
```

## prints {"mode":"copy"}: code

```
h1{color:red}*{color:blue}h2{color:red}
```
