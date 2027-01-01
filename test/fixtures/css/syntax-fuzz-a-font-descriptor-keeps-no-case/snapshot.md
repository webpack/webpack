## tokenizes: tokens

```
at-keyword[0,10|1,10] left-curly-bracket[10,11] ident[11,22] colon[22,23] ident[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="font-face" name[1,10] block[10,24]
    declarations: Declaration[11,24] name="font-weight" name[11,22] value[23,24]
      value: Ident[23,24] value="D"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-weight: d;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-weight:d}
```

## prints {"mode":"copy"}: code

```
@font-face{font-weight:D
```
