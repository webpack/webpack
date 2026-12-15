## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] whitespace[10,12] comment[12,20|14,18|12,14]/* whitespace[20,22] colon[22,23] whitespace[23,25] comment[25,33|27,31|25,27]/* whitespace[33,35] ident[35,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,40] name="property" name[2,10] value[35,40]
      value: Ident[35,40] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  property/*test*/  :  /*test*/ value;
}

```

## prints {"mode":"minify"}: code

```
a{property:value}
```

## prints {"mode":"copy"}: code

```
a{property  /*test*/  :  /*test*/  value}
```
