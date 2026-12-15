## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] dimension[7,11|7,9|9,11]integer whitespace[11,12] ident[12,17] semicolon[17,18] ident[18,29] colon[29,30] number[30,31]integer whitespace[31,32] number[32,33]integer right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="font" name[2,6] value[7,17]
      value[0]: Dimension[7,11] name="px" value=12 integer name[9,11] value[7,9]
      value[1]: Whitespace[11,12] value=" "
      value[2]: Ident[12,17] value="serif"
    declarations[1]: Declaration[18,33] name="line-height" name[18,29] value[30,33]
      value[0]: Number[30,31] value=2 integer value[30,31]
      value[1]: Whitespace[31,32] value=" "
      value[2]: Number[32,33] value=3 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  font: 12px serif;
  line-height: 2 3;
}

```

## prints {"mode":"minify"}: code

```
a{font:12px serif;line-height:2 3}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{font:12px serif;line-height:2 3}
```

## prints {"mode":"copy"}: code

```
a{font:12px serif;line-height:2 3}
```
