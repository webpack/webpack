## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] dimension[7,11|7,9|9,11]integer whitespace[11,12] ident[12,19] semicolon[19,20] ident[20,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="font" name[2,6] value[7,19]
      value[0]: Dimension[7,11] name="px" value=12 integer name[9,11] value[7,9]
      value[1]: Whitespace[11,12] value=" "
      value[2]: Ident[12,19] value="inherit"
    declarations[1]: Declaration[20,33] name="line-height" name[20,31] value[32,33]
      value: Number[32,33] value=2 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  font: 12px inherit;
  line-height: 2;
}

```

## prints {"mode":"minify"}: code

```
a{font:12px inherit;line-height:2}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{font:12px inherit;line-height:2}
```

## prints {"mode":"copy"}: code

```
a{font:12px inherit;line-height:2}
```
