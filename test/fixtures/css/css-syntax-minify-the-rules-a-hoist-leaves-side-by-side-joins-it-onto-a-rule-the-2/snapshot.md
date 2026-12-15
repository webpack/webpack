## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,10] colon[10,11] ident[11,14] right-curly-bracket[14,15] right-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules[0]: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,15] block[4,15]
      prelude[0]: Delim[2,3] value="."
      prelude[1]: Ident[3,4] value="x"
      declarations: Declaration[5,14] name="color" name[5,10] value[11,14]
        value: Ident[11,14] value="red"
  rules[1]: QualifiedRule[16,29] block[18,29]
    prelude[0]: Delim[16,17] value="."
    prelude[1]: Ident[17,18] value="p"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  .x {
    color: red;
  }
}
.p {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{.x{color:red}}.p{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.p,a .x{color:red}
```

## prints {"mode":"copy"}: code

```
a{.x{color:red}}.p{color:red}
```
