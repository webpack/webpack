## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,10] colon[10,11] ident[11,14] right-curly-bracket[14,15] right-curly-bracket[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules[0]: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,15] block[4,15]
      prelude[0]: Delim[2,3] value="."
      prelude[1]: Ident[3,4] value="x"
      declarations: Declaration[5,14] name="color" name[5,10] value[11,14]
        value: Ident[11,14] value="red"
  rules[1]: QualifiedRule[16,28] block[17,28]
    prelude: Ident[16,17] value="a"
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  .x {
    color: red;
  }
}
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{.x{color:red}}a{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a,a .x{color:red}
```

## prints {"mode":"copy"}: code

```
a{.x{color:red}}a{color:red}
```
