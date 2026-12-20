## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,10|4,8|8,10]number right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="x" name[2,3] value[4,10]
      value: Dimension[4,10] name="pt" value=0.75 name[8,10] value[4,8]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 0.75pt;
}

```

## prints {"mode":"minify"}: code

```
a{x:.75pt}
```

## prints {"mode":"minify","convertLengthUnits":true}: code

```
a{x:1px}
```

## prints {"mode":"copy"}: code

```
a{x:0.75pt}
```
