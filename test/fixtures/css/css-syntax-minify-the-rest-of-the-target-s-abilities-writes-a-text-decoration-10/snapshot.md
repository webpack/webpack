## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,27] whitespace[27,28] ident[28,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="text-decoration" name[2,17] value[18,35]
      value[0]: Ident[18,27] value="underline"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Ident[28,35] value="inherit"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: underline inherit;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline inherit}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{text-decoration:underline inherit}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:underline inherit}
```
