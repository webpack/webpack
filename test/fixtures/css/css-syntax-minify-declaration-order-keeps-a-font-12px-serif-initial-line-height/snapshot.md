## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] dimension[7,11|7,9|9,11]integer whitespace[11,12] ident[12,17] comma[17,18] ident[18,25] semicolon[25,26] ident[26,37] colon[37,38] number[38,39]integer right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="font" name[2,6] value[7,25]
      value[0]: Dimension[7,11] name="px" value=12 integer name[9,11] value[7,9]
      value[1]: Whitespace[11,12] value=" "
      value[2]: Ident[12,17] value="serif"
      value[3]: Comma[17,18] value=","
      value[4]: Ident[18,25] value="initial"
    declarations[1]: Declaration[26,39] name="line-height" name[26,37] value[38,39]
      value: Number[38,39] value=2 integer value[38,39]
```

## prints {"mode":"beautify"}: code

```
a {
  font:
    12px serif,
    initial;
  line-height: 2;
}

```

## prints {"mode":"minify"}: code

```
a{font:12px serif,initial;line-height:2}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{font:12px serif,initial;line-height:2}
```

## prints {"mode":"copy"}: code

```
a{font:12px serif,initial;line-height:2}
```
