## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,24] semicolon[24,25] ident[25,35] colon[35,36] ident[36,44] semicolon[44,45] ident[45,60] colon[60,61] ident[61,73] semicolon[73,74] ident[74,87] colon[87,88] ident[88,101] right-curly-bracket[101,102] end=102
```

## parses: tree

```
Stylesheet[0,102]
  rules: QualifiedRule[0,102] block[1,102]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,24] name="align-items" name[2,13] value[14,24]
      value: Ident[14,24] value="flex-start"
    declarations[1]: Declaration[25,44] name="align-self" name[25,35] value[36,44]
      value: Ident[36,44] value="flex-end"
    declarations[2]: Declaration[45,73] name="justify-content" name[45,60] value[61,73]
      value: Ident[61,73] value="space-around"
    declarations[3]: Declaration[74,101] name="align-content" name[74,87] value[88,101]
      value: Ident[88,101] value="space-between"
```

## prints {"mode":"beautify"}: code

```
a {
  align-items: flex-start;
  align-self: flex-end;
  justify-content: space-around;
  align-content: space-between;
}

```

## prints {"mode":"minify"}: code

```
a{align-items:flex-start;align-self:flex-end;place-content:space-between space-around}
```

## prints {"mode":"minify","environment":{"browsers":["ie 10"]}}: code

```
a{-ms-flex-align:start;align-items:flex-start;-ms-flex-item-align:end;align-self:flex-end;-ms-flex-pack:distribute;justify-content:space-around;-ms-flex-line-pack:justify;align-content:space-between}
```

## prints {"mode":"copy"}: code

```
a{align-items:flex-start;align-self:flex-end;justify-content:space-around;align-content:space-between}
```
