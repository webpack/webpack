## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,22] colon[22,23] ident[23,35] semicolon[35,36] ident[36,57] colon[57,58] ident[58,64] semicolon[64,65] ident[65,86] colon[86,87] ident[87,97] semicolon[97,98] ident[98,123] colon[123,124] ident[124,133] right-curly-bracket[133,134] end=134
```

## parses: tree

```
Stylesheet[0,134]
  rules: QualifiedRule[0,134] block[1,134]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,35] name="text-decoration-line" name[2,22] value[23,35]
      value: Ident[23,35] value="line-through"
    declarations[1]: Declaration[36,64] name="text-decoration-style" name[36,57] value[58,64]
      value: Ident[58,64] value="double"
    declarations[2]: Declaration[65,97] name="text-decoration-color" name[65,86] value[87,97]
      value: Ident[87,97] value="CanvasText"
    declarations[3]: Declaration[98,133] name="text-decoration-thickness" name[98,123] value[124,133]
      value: Ident[124,133] value="from-font"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration-line: line-through;
  text-decoration-style: double;
  text-decoration-color: canvastext;
  text-decoration-thickness: from-font;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:line-through double canvastext from-font}
```

## prints {"mode":"copy"}: code

```
a{text-decoration-line:line-through;text-decoration-style:double;text-decoration-color:CanvasText;text-decoration-thickness:from-font}
```
