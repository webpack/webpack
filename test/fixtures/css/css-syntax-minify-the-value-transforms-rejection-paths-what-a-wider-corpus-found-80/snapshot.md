## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] dimension[7,11|7,9|9,11]integer delim[11,12] number[12,24]number whitespace[24,25] ident[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="font" name[2,6] value[7,26]
      value[0]: Dimension[7,11] name="px" value=14 integer name[9,11] value[7,9]
      value[1]: Delim[11,12] value="/"
      value[2]: Number[12,24] value=1.4285714286 value[12,24]
      value[3]: Whitespace[24,25] value=" "
      value[4]: Ident[25,26] value="x"
```

## prints {"mode":"beautify"}: code

```
a {
  font: 14px/1.4285714286 x;
}

```

## prints {"mode":"minify"}: code

```
a{font:14px/1.42857143 x}
```

## prints {"mode":"copy"}: code

```
a{font:14px/1.4285714286 x}
```
