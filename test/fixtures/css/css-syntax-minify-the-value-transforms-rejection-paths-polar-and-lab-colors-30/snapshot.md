## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] percentage[8,16|8,15]number whitespace[16,17] number[17,21]number whitespace[21,22] dimension[22,27|22,24|24,27]integer right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="x" name[2,3] value[4,28]
      value: Function[4,28] name="lch" name[4,7]
        value[0]: Percentage[8,16] value=29.2345 value[8,15]
        value[1]: Whitespace[16,17] value=" "
        value[2]: Number[17,21] value=44.2 value[17,21]
        value[3]: Whitespace[21,22] value=" "
        value[4]: Dimension[22,27] name="deg" value=45 integer name[24,27] value[22,24]
```

## prints {"mode":"beautify"}: code

```
a {
  x: lch(29.2345% 44.2 45deg);
}

```

## prints {"mode":"minify"}: code

```
a{x:lch(29.2345% 44.2 45deg)}
```

## prints {"mode":"copy"}: code

```
a{x:lch(29.2345% 44.2 45deg)}
```
