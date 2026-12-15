## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,24|12,23] function[24,29|24,28] percentage[29,31|29,30]integer whitespace[31,32] delim[32,33] whitespace[33,34] dimension[34,38|34,36|36,38]integer right-parenthesis[38,39] comma[39,40] number[40,41]integer comma[41,42] number[42,43]integer right-parenthesis[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[1,45]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,44] name="transform" name[2,11] value[12,44]
      value: Function[12,44] name="translate3d" name[12,23]
        value[0]: Function[24,39] name="calc" name[24,28]
          value[0]: Percentage[29,31] value=0 integer value[29,30]
          value[1]: Whitespace[31,32] value=" "
          value[2]: Delim[32,33] value="-"
          value[3]: Whitespace[33,34] value=" "
          value[4]: Dimension[34,38] name="px" value=16 integer name[36,38] value[34,36]
        value[1]: Comma[39,40] value=","
        value[2]: Number[40,41] value=0 integer value[40,41]
        value[3]: Comma[41,42] value=","
        value[4]: Number[42,43] value=0 integer value[42,43]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate3d(calc(0% - 16px), 0, 0);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(-16px)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate3d(calc(0% - 16px),0,0)}
```
