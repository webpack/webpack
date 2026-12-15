## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] dimension[7,11|7,9|9,11]integer whitespace[11,12] ident[12,17] semicolon[17,18] ident[18,29] colon[29,30] dimension[30,34|30,31|31,34]integer right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="font" name[2,6] value[7,17]
      value[0]: Dimension[7,11] name="px" value=12 integer name[9,11] value[7,9]
      value[1]: Whitespace[11,12] value=" "
      value[2]: Ident[12,17] value="serif"
    declarations[1]: Declaration[18,34] name="line-height" name[18,29] value[30,34]
      value: Dimension[30,34] name="deg" value=2 integer name[31,34] value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  font: 12px serif;
  line-height: 2deg;
}

```

## prints {"mode":"minify"}: code

```
a{font:12px serif;line-height:2deg}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{font:12px serif;line-height:2deg}
```

## prints {"mode":"copy"}: code

```
a{font:12px serif;line-height:2deg}
```
