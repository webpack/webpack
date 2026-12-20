## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,11] colon[11,12] ident[12,18] semicolon[18,19] ident[19,27] colon[27,28] ident[28,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,18] name="position" name[3,11] value[12,18]
      value: Ident[12,18] value="sticky"
    declarations[1]: Declaration[19,42] name="position" name[19,27] value[28,42]
      value: Ident[28,42] value="-webkit-sticky"
```

## prints {"mode":"beautify"}: code

```
.a {
  position: sticky;
  position: -webkit-sticky;
}

```

## prints {"mode":"minify"}: code

```
.a{position:sticky;position:-webkit-sticky}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.a{position:sticky}
```

## prints {"mode":"copy"}: code

```
.a{position:sticky;position:-webkit-sticky}
```
