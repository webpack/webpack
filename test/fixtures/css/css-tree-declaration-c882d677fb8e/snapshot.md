## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] delim[11,12] ident[12,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="property" name[2,10] value[11,23]
      value[0]: Delim[11,12] value="!"
      value[1]: Ident[12,23] value="important\t"
```

## prints {"mode":"beautify"}: code

```
a {
  property: !important\9;
}

```

## prints {"mode":"minify"}: code

```
a{property:!important\9}
```

## prints {"mode":"copy"}: code

```
a{property:!important\9}
```
