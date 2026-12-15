## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer semicolon[16,17] ident[17,20] colon[20,21] number[21,22]integer semicolon[22,23] ident[23,35] colon[35,36] dimension[36,39|36,37|37,39]integer semicolon[39,40] ident[40,53] colon[53,54] dimension[54,57|54,55|55,57]integer semicolon[57,58] ident[58,69] colon[69,70] dimension[70,73|70,71|71,73]integer right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules: QualifiedRule[0,74] block[1,74]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="margin-top" name[2,12] value[13,16]
      value: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
    declarations[1]: Declaration[17,22] name="--x" name[17,20] value[21,22]
      value: Number[21,22] value=1 integer value[21,22]
    declarations[2]: Declaration[23,39] name="margin-right" name[23,35] value[36,39]
      value: Dimension[36,39] name="px" value=1 integer name[37,39] value[36,37]
    declarations[3]: Declaration[40,57] name="margin-bottom" name[40,53] value[54,57]
      value: Dimension[54,57] name="px" value=1 integer name[55,57] value[54,55]
    declarations[4]: Declaration[58,73] name="margin-left" name[58,69] value[70,73]
      value: Dimension[70,73] name="px" value=1 integer name[71,73] value[70,71]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: 1px;
  --x: 1;
  margin-right: 1px;
  margin-bottom: 1px;
  margin-left: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{--x:1;margin:1px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{--x:1;margin:1px}
```

## prints {"mode":"copy"}: code

```
a{margin-top:1px;--x:1;margin-right:1px;margin-bottom:1px;margin-left:1px}
```
