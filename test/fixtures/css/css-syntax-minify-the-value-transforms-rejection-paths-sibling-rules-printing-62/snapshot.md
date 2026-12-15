## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] delim[11,12] ident[12,21] right-curly-bracket[21,22] ident[22,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules[0]: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="color" important name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[22,35] block[23,35]
    prelude: Ident[22,23] value="a"
    declarations: Declaration[24,34] name="color" name[24,29] value[30,34]
      value: Ident[30,34] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red !important;
}
a {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
a{color:red!important}a{color:blue}
```

## prints {"mode":"copy"}: code

```
a{color:red!important}a{color:blue}
```
