## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,30] colon[30,31] whitespace[31,32] ident[32,36] whitespace[36,37] dimension[37,42|37,40|40,42]integer semicolon[42,43] whitespace[43,44] ident[44,67] colon[67,68] whitespace[68,69] ident[69,73] whitespace[73,74] dimension[74,79|74,77|77,79]integer semicolon[79,80] whitespace[80,81] right-curly-bracket[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules: QualifiedRule[0,82] block[4,82]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    declarations[0]: Declaration[6,42] name="contain-intrinsic-height" name[6,30] value[32,42]
      value[0]: Ident[32,36] value="auto"
      value[1]: Whitespace[36,37] value=" "
      value[2]: Dimension[37,42] name="px" value=200 integer name[40,42] value[37,40]
    declarations[1]: Declaration[44,79] name="contain-intrinsic-width" name[44,67] value[69,79]
      value[0]: Ident[69,73] value="auto"
      value[1]: Whitespace[73,74] value=" "
      value[2]: Dimension[74,79] name="px" value=300 integer name[77,79] value[74,77]
```

## prints {"mode":"beautify"}: code

```
div {
  contain-intrinsic-height: auto 200px;
  contain-intrinsic-width: auto 300px;
}

```

## prints {"mode":"minify"}: code

```
div{contain-intrinsic-height:auto 200px;contain-intrinsic-width:auto 300px}
```

## prints {"mode":"copy"}: code

```
div { contain-intrinsic-height: auto 200px; contain-intrinsic-width: auto 300px; }
```
