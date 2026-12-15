## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,24|12,23] dimension[24,27|24,25|25,27]integer comma[27,28] dimension[28,31|28,29|29,31]integer comma[31,32] percentage[32,34|32,33]integer right-parenthesis[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="transform" name[2,11] value[12,35]
      value: Function[12,35] name="translate3d" name[12,23]
        value[0]: Dimension[24,27] name="px" value=1 integer name[25,27] value[24,25]
        value[1]: Comma[27,28] value=","
        value[2]: Dimension[28,31] name="px" value=2 integer name[29,31] value[28,29]
        value[3]: Comma[31,32] value=","
        value[4]: Percentage[32,34] value=0 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate3d(1px, 2px, 0%);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate3d(1px,2px,0%)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate3d(1px,2px,0%)}
```
