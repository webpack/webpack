## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,13] whitespace[13,14] ident[14,18] whitespace[18,19] dimension[19,23|19,21|21,23]integer whitespace[23,24] ident[24,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="font" name[2,6] value[7,29]
      value[0]: Ident[7,13] value="italic"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,18] value="bold"
      value[3]: Whitespace[18,19] value=" "
      value[4]: Dimension[19,23] name="px" value=12 integer name[21,23] value[19,21]
      value[5]: Whitespace[23,24] value=" "
      value[6]: Ident[24,29] value="Arial"
```

## prints {"mode":"beautify"}: code

```
a {
  font: italic bold 12px Arial;
}

```

## prints {"mode":"minify"}: code

```
a{font:italic 700 12px Arial}
```

## prints {"mode":"copy"}: code

```
a{font:italic bold 12px Arial}
```
