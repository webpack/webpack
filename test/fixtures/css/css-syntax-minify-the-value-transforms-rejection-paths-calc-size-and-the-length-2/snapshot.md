## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,24|12,23] dimension[24,27|24,25|25,27]integer comma[27,28] whitespace[28,29] dimension[29,32|29,30|30,32]integer comma[32,33] whitespace[33,34] dimension[34,37|34,35|35,37]integer right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="transform" name[2,11] value[12,38]
      value: Function[12,38] name="translate3d" name[12,23]
        value[0]: Dimension[24,27] name="px" value=0 integer name[25,27] value[24,25]
        value[1]: Comma[27,28] value=","
        value[2]: Whitespace[28,29] value=" "
        value[3]: Dimension[29,32] name="em" value=1 integer name[30,32] value[29,30]
        value[4]: Comma[32,33] value=","
        value[5]: Whitespace[33,34] value=" "
        value[6]: Dimension[34,37] name="em" value=2 integer name[35,37] value[34,35]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate3d(0px, 1em, 2em);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate3d(0,1em,2em)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate3d(0px, 1em, 2em)}
```
