## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,12|8,10|10,12]integer right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="width" name[2,7] value[8,12]
      value: Dimension[8,12] name="mm" value=10 integer name[10,12] value[8,10]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 10mm;
}

```

## prints {"mode":"minify"}: code

```
a{width:10mm}
```

## prints {"mode":"minify","convertLengthUnits":true}: code

```
a{width:1cm}
```

## prints {"mode":"minify","convertLengthUnits":false}: code

```
a{width:10mm}
```

## prints {"mode":"copy"}: code

```
a{width:10mm}
```
