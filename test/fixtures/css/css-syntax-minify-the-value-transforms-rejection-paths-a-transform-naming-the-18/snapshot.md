## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,24|12,23] percentage[24,28|24,27]integer comma[28,29] number[29,30]integer comma[30,31] number[31,32]integer right-parenthesis[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="transform" name[2,11] value[12,33]
      value: Function[12,33] name="translate3d" name[12,23]
        value[0]: Percentage[24,28] value=-50 integer value[24,27]
        value[1]: Comma[28,29] value=","
        value[2]: Number[29,30] value=0 integer value[29,30]
        value[3]: Comma[30,31] value=","
        value[4]: Number[31,32] value=0 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate3d(-50%, 0, 0);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(-50%)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate3d(-50%,0,0)}
```
