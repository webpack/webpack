## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,24|12,23] number[24,25]integer comma[25,26] number[26,27]integer right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="transform" name[2,11] value[12,28]
      value: Function[12,28] name="translate3d" name[12,23]
        value[0]: Number[24,25] value=0 integer value[24,25]
        value[1]: Comma[25,26] value=","
        value[2]: Number[26,27] value=0 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate3d(0, 0);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate3d(0,0)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate3d(0,0)}
```
