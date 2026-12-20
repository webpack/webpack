## tokenizes: tokens

```
ident[0,4] delim[4,5] ident[5,8] whitespace[8,9] left-curly-bracket[9,10] ident[10,19] colon[19,20] whitespace[20,21] dimension[21,26|21,23|23,26]integer semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] whitespace[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,29] block[9,29]
    prelude[0]: Ident[0,4] value="view"
    prelude[1]: Delim[4,5] value="."
    prelude[2]: Ident[5,8] value="foo"
    prelude[3]: Whitespace[8,9] value=" "
    declarations: Declaration[10,26] name="font-size" name[10,19] value[21,26]
      value: Dimension[21,26] name="rpx" value=14 integer name[23,26] value[21,23]
```

## prints {"mode":"beautify"}: code

```
view.foo {
  font-size: 14rpx;
}

```

## prints {"mode":"minify"}: code

```
view.foo{font-size:14rpx}
```

## prints {"mode":"copy"}: code

```
view.foo {font-size: 14rpx;
}

```
