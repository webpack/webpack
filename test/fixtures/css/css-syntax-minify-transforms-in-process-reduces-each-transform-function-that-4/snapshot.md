## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,24|12,23] dimension[24,27|24,25|25,27]integer comma[27,28] dimension[28,31|28,29|29,31]integer comma[31,32] number[32,33]integer right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="transform" name[2,11] value[12,34]
      value: Function[12,34] name="translate3d" name[12,23]
        value[0]: Dimension[24,27] name="px" value=1 integer name[25,27] value[24,25]
        value[1]: Comma[27,28] value=","
        value[2]: Dimension[28,31] name="px" value=2 integer name[29,31] value[28,29]
        value[3]: Comma[31,32] value=","
        value[4]: Number[32,33] value=0 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate3d(1px, 2px, 0);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(1px,2px)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate3d(1px,2px,0)}
```
