## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,24|12,23] number[24,25]integer comma[25,26] number[26,27]integer comma[27,28] number[28,29]integer right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="transform" name[2,11] value[12,30]
      value: Function[12,30] name="translate3d" name[12,23]
        value[0]: Number[24,25] value=0 integer value[24,25]
        value[1]: Comma[25,26] value=","
        value[2]: Number[26,27] value=0 integer value[26,27]
        value[3]: Comma[27,28] value=","
        value[4]: Number[28,29] value=0 integer value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate3d(0, 0, 0);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translateZ(0)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate3d(0,0,0)}
```
