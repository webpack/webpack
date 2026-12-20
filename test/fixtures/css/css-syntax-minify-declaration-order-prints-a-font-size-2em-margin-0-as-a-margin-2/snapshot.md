## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,10]integer semicolon[10,11] ident[11,20] colon[20,21] dimension[21,24|21,22|22,24]integer right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,10] name="margin" name[2,8] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
    declarations[1]: Declaration[11,24] name="font-size" name[11,20] value[21,24]
      value: Dimension[21,24] name="em" value=2 integer name[22,24] value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0;
  font-size: 2em;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0;font-size:2em}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{margin:0;font-size:2em}
```

## prints {"mode":"copy"}: code

```
a{margin:0;font-size:2em}
```
