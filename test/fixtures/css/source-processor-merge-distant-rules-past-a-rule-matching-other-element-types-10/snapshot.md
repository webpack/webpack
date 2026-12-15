## tokenizes: tokens

```
ident[0,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] ident[13,15] comma[15,16] ident[16,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,29] right-curly-bracket[29,30] ident[30,32] left-curly-bracket[32,33] ident[33,38] colon[38,39] ident[39,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude: Ident[0,2] value="h1"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,30] block[18,30]
    prelude[0]: Ident[13,15] value="h3"
    prelude[1]: Comma[15,16] value=","
    prelude[2]: Ident[16,18] value="h2"
    declarations: Declaration[19,29] name="color" name[19,24] value[25,29]
      value: Ident[25,29] value="blue"
  rules[2]: QualifiedRule[30,43] block[32,43]
    prelude: Ident[30,32] value="h2"
    declarations: Declaration[33,42] name="color" name[33,38] value[39,42]
      value: Ident[39,42] value="red"
```

## prints {"mode":"beautify"}: code

```
h1 {
  color: red;
}
h3,
h2 {
  color: blue;
}
h2 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1{color:red}h2,h3{color:blue}h2{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
h1{color:red}h2,h3{color:blue}h2{color:red}
```

## prints {"mode":"copy"}: code

```
h1{color:red}h3,h2{color:blue}h2{color:red}
```
