## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] delim[11,12] whitespace[12,14] ident[14,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="property" important name[2,10]
```

## prints {"mode":"beautify"}: code

```
a {
  property:  !important;
}

```

## prints {"mode":"copy"}: code

```
a{property:!  important}
```
