## tokenizes: tokens

```
comment[0,11|2,9|0,2]/* whitespace[11,12] comment[12,22|14,20|12,14]/* whitespace[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[11,35]
  rules: QualifiedRule[23,35] block[24,35]
    prelude: Ident[23,24] value="a"
    declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
      value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
/*! keep */
/* drop */
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
/*! keep */a{color:red}
```

## prints {"mode":"copy"}: code

```
/*! keep */
/* drop */
a{color:red}
```
