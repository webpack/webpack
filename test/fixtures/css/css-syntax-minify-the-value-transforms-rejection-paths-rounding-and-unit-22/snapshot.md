## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,8|4,6|6,8]integer right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[1,9]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,8] name="x" name[2,3] value[4,8]
      value: Dimension[4,8] name="mm" value=10 integer name[6,8] value[4,6]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 10mm;
}

```

## prints {"mode":"minify"}: code

```
a{x:10mm}
```

## prints {"mode":"minify","convertLengthUnits":true}: code

```
a{x:1cm}
```

## prints {"mode":"copy"}: code

```
a{x:10mm}
```
