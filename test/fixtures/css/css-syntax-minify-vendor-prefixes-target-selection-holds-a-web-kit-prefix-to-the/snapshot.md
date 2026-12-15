## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] ident[15,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="font-kerning" name[2,14] value[15,21]
      value: Ident[15,21] value="normal"
```

## prints {"mode":"beautify"}: code

```
a {
  font-kerning: normal;
}

```

## prints {"mode":"minify"}: code

```
a{font-kerning:normal}
```

## prints {"mode":"minify","environment":{"browsers":["ios_saf 11.3"]}}: code

```
a{-webkit-font-kerning:normal;font-kerning:normal}
```

## prints {"mode":"minify","environment":{"browsers":["safari 9"]}}: code

```
a{-webkit-font-kerning:normal;font-kerning:normal}
```

## prints {"mode":"minify","environment":{"browsers":["ios_saf 12.0"]}}: code

```
a{font-kerning:normal}
```

## prints {"mode":"minify","environment":{"browsers":["safari 9.1"]}}: code

```
a{font-kerning:normal}
```

## prints {"mode":"copy"}: code

```
a{font-kerning:normal}
```
