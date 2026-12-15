## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] delim[11,12] ident[12,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="property" important name[2,10]
```

## prints {"mode":"beautify"}: code

```
a {
  property:  !important;
}

```

## prints {"mode":"copy"}: code

```
a{property:!IMPORTANT}
```
