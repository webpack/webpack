## tokenizes: tokens

```
ident[0,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] left-square-bracket[13,14] ident[14,19] right-square-bracket[19,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,31] right-curly-bracket[31,32] ident[32,34] left-curly-bracket[34,35] ident[35,40] colon[40,41] ident[41,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude: Ident[0,2] value="h1"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,32] block[20,32]
    prelude: SimpleBlock[13,20] value="["
      value: Ident[14,19] value="title"
    declarations: Declaration[21,31] name="color" name[21,26] value[27,31]
      value: Ident[27,31] value="blue"
  rules[2]: QualifiedRule[32,45] block[34,45]
    prelude: Ident[32,34] value="h2"
    declarations: Declaration[35,44] name="color" name[35,40] value[41,44]
      value: Ident[41,44] value="red"
```

## prints {"mode":"beautify"}: code

```
h1 {
  color: red;
}
[title] {
  color: blue;
}
h2 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1{color:red}[title]{color:blue}h2{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
h1{color:red}[title]{color:blue}h2{color:red}
```

## prints {"mode":"copy"}: code

```
h1{color:red}[title]{color:blue}h2{color:red}
```
