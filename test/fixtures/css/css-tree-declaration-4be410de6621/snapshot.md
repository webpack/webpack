## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] comment[10,18|12,16|10,12]/* colon[18,19] ident[19,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="property" name[2,10] value[19,24]
      value: Ident[19,24] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  property/*test*/: value;
}

```

## prints {"mode":"minify"}: code

```
a{property:value}
```

## prints {"mode":"copy"}: code

```
a{property/*test*/:value}
```
