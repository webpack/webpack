## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,37|13,36] ident[37,41] comma[41,42] ident[42,45] comma[45,46] ident[46,50] right-parenthesis[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[1,52]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,51] name="background" name[2,12] value[13,51]
      value: Function[13,51] name="-webkit-linear-gradient" name[13,36]
        value[0]: Ident[37,41] value="left"
        value[1]: Comma[41,42] value=","
        value[2]: Ident[42,45] value="red"
        value[3]: Comma[45,46] value=","
        value[4]: Ident[46,50] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: -webkit-linear-gradient(left, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:-webkit-linear-gradient(left,red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:-webkit-linear-gradient(left,red,blue)}
```
