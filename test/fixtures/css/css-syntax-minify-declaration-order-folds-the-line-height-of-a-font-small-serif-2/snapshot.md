## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,12] whitespace[12,13] ident[13,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="font" name[2,6] value[7,18]
      value[0]: Ident[7,12] value="small"
      value[1]: Whitespace[12,13] value=" "
      value[2]: Ident[13,18] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font: small serif;
}

```

## prints {"mode":"minify"}: code

```
a{font:small serif}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{font:small serif}
```

## prints {"mode":"copy"}: code

```
a{font:small serif}
```
