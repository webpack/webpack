## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,12] right-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules[0]: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="color" name[2,7] value[8,12]
      value: Ident[8,12] value="blue"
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
a {
  color: blue;
}
a {
  .x {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:blue;.x{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:blue}a .x{color:red}
```

## prints {"mode":"copy"}: code

```
a{color:blue}a{.x{color:red}}
```
