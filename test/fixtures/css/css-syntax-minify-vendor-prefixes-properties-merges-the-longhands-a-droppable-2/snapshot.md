## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] ident[16,20] semicolon[20,21] ident[21,30] colon[30,31] ident[31,35] semicolon[35,36] ident[36,54] colon[54,55] ident[55,65] semicolon[65,66] ident[66,87] colon[87,88] ident[88,94] semicolon[94,95] ident[95,113] colon[113,114] ident[114,117] semicolon[117,118] ident[118,132] colon[132,133] ident[133,136] right-curly-bracket[136,137] end=137
```

## parses: tree

```
Stylesheet[0,137]
  rules: QualifiedRule[0,137] block[1,137]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,20] name="-ms-flex-wrap" name[2,15] value[16,20]
      value: Ident[16,20] value="wrap"
    declarations[1]: Declaration[21,35] name="flex-wrap" name[21,30] value[31,35]
      value: Ident[31,35] value="wrap"
    declarations[2]: Declaration[36,65] name="-webkit-box-orient" name[36,54] value[55,65]
      value: Ident[55,65] value="horizontal"
    declarations[3]: Declaration[66,94] name="-webkit-box-direction" name[66,87] value[88,94]
      value: Ident[88,94] value="normal"
    declarations[4]: Declaration[95,117] name="-ms-flex-direction" name[95,113] value[114,117]
      value: Ident[114,117] value="row"
    declarations[5]: Declaration[118,136] name="flex-direction" name[118,132] value[133,136]
      value: Ident[133,136] value="row"
```

## prints {"mode":"beautify"}: code

```
a {
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  -webkit-box-orient: horizontal;
  -webkit-box-direction: normal;
  -ms-flex-direction: row;
  flex-direction: row;
}

```

## prints {"mode":"minify"}: code

```
a{-ms-flex-wrap:wrap;flex-wrap:wrap;-webkit-box-orient:horizontal;-webkit-box-direction:normal;-ms-flex-direction:row;flex-direction:row}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{flex-flow:wrap}
```

## prints {"mode":"copy"}: code

```
a{-ms-flex-wrap:wrap;flex-wrap:wrap;-webkit-box-orient:horizontal;-webkit-box-direction:normal;-ms-flex-direction:row;flex-direction:row}
```
