## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] ident[19,23] semicolon[23,24] ident[24,35] colon[35,36] ident[36,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,23] name="-moz-user-select" name[2,18] value[19,23]
      value: Ident[19,23] value="none"
    declarations[1]: Declaration[24,40] name="user-select" name[24,35] value[36,40]
      value: Ident[36,40] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  -moz-user-select: none;
  user-select: none;
}

```

## prints {"mode":"minify"}: code

```
a{-moz-user-select:none;user-select:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{user-select:none}
```

## prints {"mode":"copy"}: code

```
a{-moz-user-select:none;user-select:none}
```
