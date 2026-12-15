## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,27] whitespace[27,28] ident[28,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,37] name="text-decoration" name[2,17] value[18,37]
      value[0]: Ident[18,27] value="underline"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Ident[28,37] value="underline"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: underline underline;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline underline}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{text-decoration:underline underline}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:underline underline}
```
