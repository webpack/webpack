## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,29] block[14,29]
    prelude: Ident[13,14] value="a"
    rules: QualifiedRule[15,28] block[17,28]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="x"
      declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
        value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
.p {
  color: red;
}
a {
  .x {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{color:red}a{.x{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.p,a .x{color:red}
```

## prints {"mode":"copy"}: code

```
.p{color:red}a{.x{color:red}}
```
