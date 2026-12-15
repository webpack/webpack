## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,12] colon[12,13] ident[13,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[2,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,19] name="grid-area" name[3,12] value[13,19]
      value: Ident[13,19] value="foot"
```

## prints {"mode":"beautify"}: code

```
.a {
  grid-area: \66oot;
}

```

## prints {"mode":"minify"}: code

```
.a{grid-area:foot}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"rewriteEscapes":false}}: code

```
.a{grid-area:\66oot}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"rewriteEscapes":true}}: code

```
.a{grid-area:foot}
```

## prints {"mode":"copy"}: code

```
.a{grid-area:\66oot}
```
