## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] number[19,20]integer whitespace[20,21] number[21,22]integer whitespace[22,23] ident[23,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="-webkit-box-flex" name[2,18] value[19,27]
      value[0]: Number[19,20] value=0 integer value[19,20]
      value[1]: Whitespace[20,21] value=" "
      value[2]: Number[21,22] value=0 integer value[21,22]
      value[3]: Whitespace[22,23] value=" "
      value[4]: Ident[23,27] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-box-flex: 0 0 auto;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-box-flex:0 0 auto}
```

## prints {"mode":"copy"}: code

```
a{-webkit-box-flex:0 0 auto}
```
