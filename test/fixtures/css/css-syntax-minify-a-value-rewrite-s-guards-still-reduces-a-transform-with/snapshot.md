## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,24|12,23] dimension[24,27|24,25|25,27]integer comma[27,28] number[28,29]integer comma[29,30] number[30,31]integer right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="transform" name[2,11] value[12,32]
      value: Function[12,32] name="translate3d" name[12,23]
        value[0]: Dimension[24,27] name="px" value=1 integer name[25,27] value[24,25]
        value[1]: Comma[27,28] value=","
        value[2]: Number[28,29] value=0 integer value[28,29]
        value[3]: Comma[29,30] value=","
        value[4]: Number[30,31] value=0 integer value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate3d(1px, 0, 0);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(1px)}
```

## prints {"mode":"minify","transforms":{"shortenNumbers":false}}: code

```
a{transform:translate(1px)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate3d(1px,0,0)}
```
