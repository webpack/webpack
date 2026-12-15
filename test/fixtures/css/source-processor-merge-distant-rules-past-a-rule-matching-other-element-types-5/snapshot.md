## tokenizes: tokens

```
ident[0,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] ident[13,16] whitespace[16,17] ident[17,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,30] right-curly-bracket[30,31] ident[31,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] ident[40,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude: Ident[0,2] value="h1"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,31] block[19,31]
    prelude[0]: Ident[13,16] value="div"
    prelude[1]: Whitespace[16,17] value=" "
    prelude[2]: Ident[17,19] value="h2"
    declarations: Declaration[20,30] name="color" name[20,25] value[26,30]
      value: Ident[26,30] value="blue"
  rules[2]: QualifiedRule[31,44] block[33,44]
    prelude: Ident[31,33] value="h2"
    declarations: Declaration[34,43] name="color" name[34,39] value[40,43]
      value: Ident[40,43] value="red"
```

## prints {"mode":"beautify"}: code

```
h1 {
  color: red;
}
div h2 {
  color: blue;
}
h2 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1{color:red}div h2{color:blue}h2{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
h1{color:red}div h2{color:blue}h2{color:red}
```

## prints {"mode":"copy"}: code

```
h1{color:red}div h2{color:blue}h2{color:red}
```
