## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] semicolon[17,18] ident[18,30] colon[30,31] ident[31,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="align-self" name[2,12] value[13,17]
      value: Ident[13,17] value="left"
    declarations[1]: Declaration[18,35] name="justify-self" name[18,30] value[31,35]
      value: Ident[31,35] value="left"
```

## prints {"mode":"beautify"}: code

```
a {
  align-self: left;
  justify-self: left;
}

```

## prints {"mode":"minify"}: code

```
a{align-self:left;justify-self:left}
```

## prints {"mode":"copy"}: code

```
a{align-self:left;justify-self:left}
```
