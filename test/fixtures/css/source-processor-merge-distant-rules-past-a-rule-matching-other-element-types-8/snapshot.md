## tokenizes: tokens

```
ident[0,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] ident[13,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,28] right-curly-bracket[28,29] ident[29,31] left-curly-bracket[31,32] ident[32,37] colon[37,38] ident[38,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude: Ident[0,2] value="h1"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,29] block[17,29]
    prelude[0]: Ident[13,15] value="h2"
    prelude[1]: Delim[15,16] value="."
    prelude[2]: Ident[16,17] value="x"
    declarations: Declaration[18,28] name="color" name[18,23] value[24,28]
      value: Ident[24,28] value="blue"
  rules[2]: QualifiedRule[29,42] block[31,42]
    prelude: Ident[29,31] value="h2"
    declarations: Declaration[32,41] name="color" name[32,37] value[38,41]
      value: Ident[38,41] value="red"
```

## prints {"mode":"beautify"}: code

```
h1 {
  color: red;
}
h2.x {
  color: blue;
}
h2 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1{color:red}h2.x{color:blue}h2{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
h1{color:red}h2.x{color:blue}h2{color:red}
```

## prints {"mode":"copy"}: code

```
h1{color:red}h2.x{color:blue}h2{color:red}
```
