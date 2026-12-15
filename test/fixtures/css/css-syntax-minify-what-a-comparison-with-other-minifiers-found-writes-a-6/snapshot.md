## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,24|12,23] function[24,29|24,28] percentage[29,31|29,30]integer whitespace[31,32] delim[32,33] whitespace[33,34] dimension[34,37|34,35|35,37]integer right-parenthesis[37,38] comma[38,39] number[39,40]integer comma[40,41] function[41,46|41,45] percentage[46,48|46,47]integer whitespace[48,49] delim[49,50] whitespace[50,51] dimension[51,54|51,52|52,54]integer right-parenthesis[54,55] right-parenthesis[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[1,57]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,56] name="transform" name[2,11] value[12,56]
      value: Function[12,56] name="translate3d" name[12,23]
        value[0]: Function[24,38] name="calc" name[24,28]
          value[0]: Percentage[29,31] value=0 integer value[29,30]
          value[1]: Whitespace[31,32] value=" "
          value[2]: Delim[32,33] value="+"
          value[3]: Whitespace[33,34] value=" "
          value[4]: Dimension[34,37] name="px" value=1 integer name[35,37] value[34,35]
        value[1]: Comma[38,39] value=","
        value[2]: Number[39,40] value=0 integer value[39,40]
        value[3]: Comma[40,41] value=","
        value[4]: Function[41,55] name="calc" name[41,45]
          value[0]: Percentage[46,48] value=0 integer value[46,47]
          value[1]: Whitespace[48,49] value=" "
          value[2]: Delim[49,50] value="+"
          value[3]: Whitespace[50,51] value=" "
          value[4]: Dimension[51,54] name="px" value=2 integer name[52,54] value[51,52]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate3d(calc(0% + 1px), 0, calc(0% + 2px));
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate3d(1px,0,calc(0% + 2px))}
```

## prints {"mode":"copy"}: code

```
a{transform:translate3d(calc(0% + 1px),0,calc(0% + 2px))}
```
