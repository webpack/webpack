## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,13] delim[13,14] ident[14,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="border" important name[2,8] value[9,13]
      value: Ident[9,13] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  border: none !important;
}

```

## prints {"mode":"minify"}: code

```
a{border:none!important}
```

## prints {"mode":"copy"}: code

```
a{border:none!important}
```
