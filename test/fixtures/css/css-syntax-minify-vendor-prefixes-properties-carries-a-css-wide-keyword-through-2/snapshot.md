## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,23] delim[23,24] ident[24,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="justify-content" important name[2,17] value[18,23]
      value: Ident[18,23] value="unset"
```

## prints {"mode":"beautify"}: code

```
a {
  justify-content: unset !important;
}

```

## prints {"mode":"minify"}: code

```
a{justify-content:unset!important}
```

## prints {"mode":"minify","environment":{"browsers":["ie 10"]}}: code

```
a{-ms-flex-pack:unset!important;justify-content:unset!important}
```

## prints {"mode":"copy"}: code

```
a{justify-content:unset!important}
```
