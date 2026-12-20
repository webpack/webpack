## tokenizes: tokens

```
ident[0,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] ident[13,15] colon[15,16] ident[16,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,32] right-curly-bracket[32,33] ident[33,35] left-curly-bracket[35,36] ident[36,41] colon[41,42] ident[42,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude: Ident[0,2] value="h1"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,33] block[21,33]
    prelude[0]: Ident[13,15] value="h2"
    prelude[1]: Colon[15,16] value=":"
    prelude[2]: Ident[16,21] value="hover"
    declarations: Declaration[22,32] name="color" name[22,27] value[28,32]
      value: Ident[28,32] value="blue"
  rules[2]: QualifiedRule[33,46] block[35,46]
    prelude: Ident[33,35] value="h2"
    declarations: Declaration[36,45] name="color" name[36,41] value[42,45]
      value: Ident[42,45] value="red"
```

## prints {"mode":"beautify"}: code

```
h1 {
  color: red;
}
h2:hover {
  color: blue;
}
h2 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1{color:red}h2:hover{color:blue}h2{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
h1{color:red}h2:hover{color:blue}h2{color:red}
```

## prints {"mode":"copy"}: code

```
h1{color:red}h2:hover{color:blue}h2{color:red}
```
