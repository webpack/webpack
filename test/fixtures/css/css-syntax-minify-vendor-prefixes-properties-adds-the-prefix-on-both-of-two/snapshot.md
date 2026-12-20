## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,18] right-curly-bracket[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,32] colon[32,33] ident[33,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules[0]: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="user-select" name[2,13] value[14,18]
      value: Ident[14,18] value="none"
  rules[1]: QualifiedRule[19,38] block[20,38]
    prelude: Ident[19,20] value="b"
    declarations: Declaration[21,37] name="user-select" name[21,32] value[33,37]
      value: Ident[33,37] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  user-select: none;
}
b {
  user-select: auto;
}

```

## prints {"mode":"minify"}: code

```
a{user-select:none}b{user-select:auto}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
a{-webkit-user-select:none;user-select:none}b{-webkit-user-select:auto;user-select:auto}
```

## prints {"mode":"copy"}: code

```
a{user-select:none}b{user-select:auto}
```
