## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] comment[10,18|12,16|10,12]/* colon[18,19] comment[19,27|21,25|19,21]/* ident[27,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="property" name[2,10] value[27,32]
      value: Ident[27,32] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  property/*test*/:/*test*/ value;
}

```

## prints {"mode":"minify"}: code

```
a{property:value}
```

## prints {"mode":"copy"}: code

```
a{property/*test*/:/*test*/value}
```
