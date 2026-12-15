## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] delim[11,12] whitespace[12,13] comment[13,17|15,15|13,15]/* whitespace[17,18] ident[18,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="property" important name[2,10]
```

## prints {"mode":"beautify"}: code

```
a {
  property:  ! /**/ important;
}

```

## prints {"mode":"copy"}: code

```
a{property:! /**/ important}
```
