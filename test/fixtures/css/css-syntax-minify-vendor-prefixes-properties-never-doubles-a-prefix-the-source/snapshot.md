## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,26] semicolon[26,27] ident[27,38] colon[38,39] ident[39,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,26] name="-webkit-user-select" name[2,21] value[22,26]
      value: Ident[22,26] value="none"
    declarations[1]: Declaration[27,43] name="user-select" name[27,38] value[39,43]
      value: Ident[39,43] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-user-select: none;
  user-select: none;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-user-select:none;user-select:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{user-select:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
a{-webkit-user-select:none;user-select:none}
```

## prints {"mode":"minify","environment":{"browsers":["safari 17"]}}: code

```
a{-webkit-user-select:none;user-select:none}
```

## prints {"mode":"copy"}: code

```
a{-webkit-user-select:none;user-select:none}
```
