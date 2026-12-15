## tokenizes: tokens

```
ident[0,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] delim[13,14] ident[14,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,33] right-curly-bracket[33,34] ident[34,36] left-curly-bracket[36,37] ident[37,42] colon[42,43] ident[43,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude: Ident[0,2] value="h1"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,34] block[22,34]
    prelude[0]: Delim[13,14] value="."
    prelude[1]: Ident[14,22] value="sm:flex"
    declarations: Declaration[23,33] name="color" name[23,28] value[29,33]
      value: Ident[29,33] value="blue"
  rules[2]: QualifiedRule[34,47] block[36,47]
    prelude: Ident[34,36] value="h2"
    declarations: Declaration[37,46] name="color" name[37,42] value[43,46]
      value: Ident[43,46] value="red"
```

## prints {"mode":"beautify"}: code

```
h1 {
  color: red;
}
.sm\:flex {
  color: blue;
}
h2 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1{color:red}.sm\:flex{color:blue}h2{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
h1{color:red}.sm\:flex{color:blue}h2{color:red}
```

## prints {"mode":"copy"}: code

```
h1{color:red}.sm\:flex{color:blue}h2{color:red}
```
