## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] dimension[21,24|21,22|22,24]integer whitespace[24,25] dimension[25,28|25,26|26,28]integer whitespace[28,29] ident[29,34] comma[34,35] ident[35,40] whitespace[40,41] dimension[41,44|41,42|42,44]integer whitespace[44,45] dimension[45,48|45,46|46,48]integer right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[1,49]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,48] name="-webkit-box-shadow" name[2,20] value[21,48]
      value[0]: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
      value[1]: Whitespace[24,25] value=" "
      value[2]: Dimension[25,28] name="px" value=1 integer name[26,28] value[25,26]
      value[3]: Whitespace[28,29] value=" "
      value[4]: Ident[29,34] value="INSET"
      value[5]: Comma[34,35] value=","
      value[6]: Ident[35,40] value="inset"
      value[7]: Whitespace[40,41] value=" "
      value[8]: Dimension[41,44] name="px" value=2 integer name[42,44] value[41,42]
      value[9]: Whitespace[44,45] value=" "
      value[10]: Dimension[45,48] name="px" value=2 integer name[46,48] value[45,46]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-box-shadow:
    1px 1px inset,
    inset 2px 2px;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-box-shadow:inset 1px 1px,inset 2px 2px}
```

## prints {"mode":"copy"}: code

```
a{-webkit-box-shadow:1px 1px INSET,inset 2px 2px}
```
