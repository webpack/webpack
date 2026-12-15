## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] delim[11,12] comment[12,20|14,18|12,14]/* ident[20,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="property" important name[2,10]
```

## prints {"mode":"beautify"}: code

```
a {
  property:  !/*test*/important;
}

```

## prints {"mode":"copy"}: code

```
a{property:!/*test*/important}
```
