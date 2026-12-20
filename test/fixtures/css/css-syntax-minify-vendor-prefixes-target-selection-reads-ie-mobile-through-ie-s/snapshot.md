## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,22] semicolon[22,23] ident[23,34] colon[34,35] ident[35,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,22] name="-ms-user-select" name[2,17] value[18,22]
      value: Ident[18,22] value="none"
    declarations[1]: Declaration[23,39] name="user-select" name[23,34] value[35,39]
      value: Ident[35,39] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  -ms-user-select: none;
  user-select: none;
}

```

## prints {"mode":"minify"}: code

```
a{-ms-user-select:none;user-select:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","ie_mob 11"]}}: code

```
a{-ms-user-select:none;user-select:none}
```

## prints {"mode":"copy"}: code

```
a{-ms-user-select:none;user-select:none}
```
