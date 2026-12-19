## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,11] whitespace[11,12] ident[12,17] whitespace[17,18] ident[18,23] semicolon[23,24] ident[24,35] colon[35,36] number[36,39]number right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,23] name="font" name[2,6] value[7,23]
      value[0]: Ident[7,11] value="bold"
      value[1]: Whitespace[11,12] value=" "
      value[2]: Ident[12,17] value="LARGE"
      value[3]: Whitespace[17,18] value=" "
      value[4]: Ident[18,23] value="serif"
    declarations[1]: Declaration[24,39] name="line-height" name[24,35] value[36,39]
      value: Number[36,39] value=1.5 value[36,39]
```

## prints {"mode":"beautify"}: code

```
a {
  font: bold large serif;
  line-height: 1.5;
}

```

## prints {"mode":"minify"}: code

```
a{font:700 large/1.5 serif}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{font:700 large/1.5 serif}
```

## prints {"mode":"copy"}: code

```
a{font:bold LARGE serif;line-height:1.5}
```
