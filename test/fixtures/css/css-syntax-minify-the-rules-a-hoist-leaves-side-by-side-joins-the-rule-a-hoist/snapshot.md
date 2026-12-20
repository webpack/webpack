## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[12,28] block[13,28]
    prelude: Ident[12,13] value="a"
    rules: QualifiedRule[14,27] block[16,27]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="x"
      declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
        value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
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
a{color:red;.x{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a,a .x{color:red}
```

## prints {"mode":"copy"}: code

```
a{color:red}a{.x{color:red}}
```
