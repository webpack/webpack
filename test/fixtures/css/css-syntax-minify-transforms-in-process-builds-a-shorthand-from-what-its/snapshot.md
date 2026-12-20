## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] ident[6,10] semicolon[10,11] ident[11,16] colon[16,17] dimension[17,20|17,18|18,20]integer semicolon[20,21] ident[21,27] colon[27,28] dimension[28,31|28,29|29,31]integer semicolon[31,32] ident[32,36] colon[36,37] ident[37,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,10] name="top" name[2,5] value[6,10]
      value: Ident[6,10] value="auto"
    declarations[1]: Declaration[11,20] name="right" name[11,16] value[17,20]
      value: Dimension[17,20] name="em" value=0 integer name[18,20] value[17,18]
    declarations[2]: Declaration[21,31] name="bottom" name[21,27] value[28,31]
      value: Dimension[28,31] name="em" value=0 integer name[29,31] value[28,29]
    declarations[3]: Declaration[32,41] name="left" name[32,36] value[37,41]
      value: Ident[37,41] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  top: auto;
  right: 0em;
  bottom: 0em;
  left: auto;
}

```

## prints {"mode":"minify"}: code

```
a{inset:auto 0 0 auto}
```

## prints {"mode":"copy"}: code

```
a{top:auto;right:0em;bottom:0em;left:auto}
```
