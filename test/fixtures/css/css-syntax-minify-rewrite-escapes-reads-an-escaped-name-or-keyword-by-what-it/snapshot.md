## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] dimension[17,20|17,18|18,20]integer semicolon[20,21] ident[21,33] colon[33,34] dimension[34,37|34,35|35,37]integer semicolon[37,38] ident[38,48] colon[48,49] dimension[49,52|49,50|50,52]integer semicolon[52,53] ident[53,66] colon[66,67] dimension[67,70|67,68|68,70]integer right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules: QualifiedRule[0,71] block[1,71]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,20] name="margin-left" name[2,16] value[17,20]
      value: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
    declarations[1]: Declaration[21,37] name="margin-right" name[21,33] value[34,37]
      value: Dimension[34,37] name="px" value=1 integer name[35,37] value[34,35]
    declarations[2]: Declaration[38,52] name="margin-top" name[38,48] value[49,52]
      value: Dimension[49,52] name="px" value=1 integer name[50,52] value[49,50]
    declarations[3]: Declaration[53,70] name="margin-bottom" name[53,66] value[67,70]
      value: Dimension[67,70] name="px" value=1 integer name[68,70] value[67,68]
```

## prints {"mode":"beautify"}: code

```
a {
  mar\67 in-left: 1px;
  margin-right: 1px;
  margin-top: 1px;
  margin-bottom: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{margin:1px}
```

## prints {"mode":"copy"}: code

```
a{mar\67 in-left:1px;margin-right:1px;margin-top:1px;margin-bottom:1px}
```
