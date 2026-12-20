## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,12] whitespace[12,13] ident[13,18] semicolon[18,19] ident[19,30] colon[30,31] ident[31,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,18] name="font" name[2,6] value[7,18]
      value[0]: Ident[7,12] value="small"
      value[1]: Whitespace[12,13] value=" "
      value[2]: Ident[13,18] value="serif"
    declarations[1]: Declaration[19,37] name="line-height" name[19,30] value[31,37]
      value: Ident[31,37] value="normal"
```

## prints {"mode":"beautify"}: code

```
a {
  font: small serif;
  line-height: normal;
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
a{font:small serif;line-height:normal}
```
