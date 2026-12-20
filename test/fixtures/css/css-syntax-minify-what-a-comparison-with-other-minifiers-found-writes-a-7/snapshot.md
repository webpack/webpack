## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,24|12,23] dimension[24,27|24,25|25,27]integer comma[27,28] number[28,29]integer comma[29,30] function[30,35|30,34] percentage[35,37|35,36]integer whitespace[37,38] delim[38,39] whitespace[39,40] dimension[40,43|40,41|41,43]integer right-parenthesis[43,44] right-parenthesis[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,45] name="transform" name[2,11] value[12,45]
      value: Function[12,45] name="translate3d" name[12,23]
        value[0]: Dimension[24,27] name="px" value=1 integer name[25,27] value[24,25]
        value[1]: Comma[27,28] value=","
        value[2]: Number[28,29] value=0 integer value[28,29]
        value[3]: Comma[29,30] value=","
        value[4]: Function[30,44] name="calc" name[30,34]
          value[0]: Percentage[35,37] value=0 integer value[35,36]
          value[1]: Whitespace[37,38] value=" "
          value[2]: Delim[38,39] value="+"
          value[3]: Whitespace[39,40] value=" "
          value[4]: Dimension[40,43] name="px" value=2 integer name[41,43] value[40,41]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate3d(1px, 0, calc(0% + 2px));
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate3d(1px,0,calc(0% + 2px))}
```

## prints {"mode":"copy"}: code

```
a{transform:translate3d(1px,0,calc(0% + 2px))}
```
