## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="user-select" name[2,13] value[14,18]
      value: Ident[14,18] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  user-select: none;
}

```

## prints {"mode":"minify"}: code

```
a{user-select:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","chrome 40"]}}: code

```
a{-webkit-user-select:none;user-select:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40","firefox 40"]}}: code

```
a{-webkit-user-select:none;-moz-user-select:none;user-select:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40","op_mini all"]}}: code

```
a{-webkit-user-select:none;user-select:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
a{-webkit-user-select:none;user-select:none}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 40"]}}: code

```
a{-moz-user-select:none;user-select:none}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 50"]}}: code

```
a{-moz-user-select:none;user-select:none}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
a{-ms-user-select:none;user-select:none}
```

## prints {"mode":"minify","environment":{"browsers":["ios_saf 15.0-15.1"]}}: code

```
a{-webkit-user-select:none;user-select:none}
```

## prints {"mode":"minify","environment":{"browsers":["safari 17"]}}: code

```
a{-webkit-user-select:none;user-select:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{user-select:none}
```

## prints {"mode":"minify","environment":{"browsers":["safari TP"]}}: code

```
a{user-select:none}
```

## prints {"mode":"copy"}: code

```
a{user-select:none}
```
