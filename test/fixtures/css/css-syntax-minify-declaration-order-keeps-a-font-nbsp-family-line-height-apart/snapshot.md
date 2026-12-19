## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] dimension[7,11|7,9|9,11]integer whitespace[11,12] ident[12,13] string[13,22|14,21] semicolon[22,23] ident[23,34] colon[34,35] number[35,36]integer right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,22] name="font" name[2,6] value[7,22]
      value[0]: Dimension[7,11] name="px" value=16 integer name[9,11] value[7,9]
      value[1]: Whitespace[11,12] value=" "
      value[2]: Ident[12,13] value=" "
      value[3]: String[13,22] value="inherit" value[14,21]
    declarations[1]: Declaration[23,36] name="line-height" name[23,34] value[35,36]
      value: Number[35,36] value=2 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
a {
  font: 16px   "inherit";
  line-height: 2;
}

```

## prints {"mode":"minify"}: code

```
a{font:16px  "inherit";line-height:2}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{font:16px  "inherit";line-height:2}
```

## prints {"mode":"copy"}: code

```
a{font:16px  "inherit";line-height:2}
```
