## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] ident[16,20] semicolon[20,21] ident[21,30] colon[30,31] ident[31,35] semicolon[35,36] ident[36,54] colon[54,55] ident[55,58] semicolon[58,59] ident[59,73] colon[73,74] ident[74,77] right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules: QualifiedRule[0,78] block[1,78]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,20] name="-ms-flex-wrap" name[2,15] value[16,20]
      value: Ident[16,20] value="wrap"
    declarations[1]: Declaration[21,35] name="flex-wrap" name[21,30] value[31,35]
      value: Ident[31,35] value="wrap"
    declarations[2]: Declaration[36,58] name="-ms-flex-direction" name[36,54] value[55,58]
      value: Ident[55,58] value="row"
    declarations[3]: Declaration[59,77] name="flex-direction" name[59,73] value[74,77]
      value: Ident[74,77] value="row"
```

## prints {"mode":"beautify"}: code

```
a {
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  -ms-flex-direction: row;
  flex-direction: row;
}

```

## prints {"mode":"minify"}: code

```
a{-ms-flex-wrap:wrap;flex-wrap:wrap;-ms-flex-direction:row;flex-direction:row}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{flex-flow:wrap}
```

## prints {"mode":"copy"}: code

```
a{-ms-flex-wrap:wrap;flex-wrap:wrap;-ms-flex-direction:row;flex-direction:row}
```
