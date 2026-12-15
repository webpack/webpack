## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,9|4,7|7,9]number right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="x" name[2,3] value[4,9]
      value: Dimension[4,9] name="cm" value=4.5 name[7,9] value[4,7]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 4.5cm;
}

```

## prints {"mode":"minify"}: code

```
a{x:4.5cm}
```

## prints {"mode":"minify","convertLengthUnits":true}: code

```
a{x:45mm}
```

## prints {"mode":"copy"}: code

```
a{x:4.5cm}
```
