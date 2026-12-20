## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] left-parenthesis[10,11] ident[11,17] whitespace[17,18] ident[18,22] whitespace[22,23] dimension[23,27|23,25|25,27]integer delim[27,28] dimension[28,31|28,29|29,31]integer right-parenthesis[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="font" name[4,8] value[10,32]
      value: SimpleBlock[10,32] value="("
        value[0]: Ident[11,17] value="ITALIC"
        value[1]: Whitespace[17,18] value=" "
        value[2]: Ident[18,22] value="Bold"
        value[3]: Whitespace[22,23] value=" "
        value[4]: Dimension[23,27] name="px" value=10 integer name[25,27] value[23,25]
        value[5]: Delim[27,28] value="/"
        value[6]: Dimension[28,31] name="PX" value=8 integer name[29,31] value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  font: (ITALIC Bold 10px/8px);
}

```

## prints {"mode":"minify"}: code

```
a{font:(ITALIC Bold 10px/8px)}
```

## prints {"mode":"copy"}: code

```
a { font: (ITALIC Bold 10px/8PX) }
```
