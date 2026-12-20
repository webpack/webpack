## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="text-combine-upright" name[2,22] value[23,26]
      value: Ident[23,26] value="all"
```

## prints {"mode":"beautify"}: code

```
a {
  text-combine-upright: all;
}

```

## prints {"mode":"minify"}: code

```
a{text-combine-upright:all}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11","safari 9"]}}: code

```
a{-ms-text-combine-horizontal:all;text-combine-upright:all}
```

## prints {"mode":"copy"}: code

```
a{text-combine-upright:all}
```
