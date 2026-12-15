## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] number[15,16]integer whitespace[16,17] ident[17,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="-webkit-flex" name[2,14] value[15,21]
      value[0]: Number[15,16] value=1 integer value[15,16]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,21] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-flex: 1 auto;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-flex:auto}
```

## prints {"mode":"copy"}: code

```
a{-webkit-flex:1 auto}
```
