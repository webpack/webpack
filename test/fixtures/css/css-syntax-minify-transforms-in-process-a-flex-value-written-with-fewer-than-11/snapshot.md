## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer whitespace[12,13] ident[13,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="-ms-flex" name[2,10] value[11,17]
      value[0]: Number[11,12] value=1 integer value[11,12]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Ident[13,17] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  -ms-flex: 1 auto;
}

```

## prints {"mode":"minify"}: code

```
a{-ms-flex:1 auto}
```

## prints {"mode":"copy"}: code

```
a{-ms-flex:1 auto}
```
