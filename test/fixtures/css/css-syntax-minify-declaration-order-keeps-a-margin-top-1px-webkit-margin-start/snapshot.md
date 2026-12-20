## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer semicolon[16,17] ident[17,37] colon[37,38] dimension[38,41|38,39|39,41]integer semicolon[41,42] ident[42,54] colon[54,55] dimension[55,58|55,56|56,58]integer semicolon[58,59] ident[59,72] colon[72,73] dimension[73,76|73,74|74,76]integer semicolon[76,77] ident[77,88] colon[88,89] dimension[89,92|89,90|90,92]integer right-curly-bracket[92,93] end=93
```

## parses: tree

```
Stylesheet[0,93]
  rules: QualifiedRule[0,93] block[1,93]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="margin-top" name[2,12] value[13,16]
      value: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
    declarations[1]: Declaration[17,41] name="-webkit-margin-start" name[17,37] value[38,41]
      value: Dimension[38,41] name="px" value=2 integer name[39,41] value[38,39]
    declarations[2]: Declaration[42,58] name="margin-right" name[42,54] value[55,58]
      value: Dimension[55,58] name="px" value=1 integer name[56,58] value[55,56]
    declarations[3]: Declaration[59,76] name="margin-bottom" name[59,72] value[73,76]
      value: Dimension[73,76] name="px" value=1 integer name[74,76] value[73,74]
    declarations[4]: Declaration[77,92] name="margin-left" name[77,88] value[89,92]
      value: Dimension[89,92] name="px" value=1 integer name[90,92] value[89,90]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: 1px;
  -webkit-margin-start: 2px;
  margin-right: 1px;
  margin-bottom: 1px;
  margin-left: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin-top:1px;-webkit-margin-start:2px;margin-right:1px;margin-bottom:1px;margin-left:1px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{margin-top:1px;-webkit-margin-start:2px;margin-right:1px;margin-bottom:1px;margin-left:1px}
```

## prints {"mode":"copy"}: code

```
a{margin-top:1px;-webkit-margin-start:2px;margin-right:1px;margin-bottom:1px;margin-left:1px}
```
