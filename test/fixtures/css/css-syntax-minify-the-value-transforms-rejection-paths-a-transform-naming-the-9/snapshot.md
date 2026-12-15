## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,20|12,19] number[20,21]integer comma[21,22] number[22,23]integer comma[23,24] number[24,27]number right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="transform" name[2,11] value[12,28]
      value: Function[12,28] name="scale3d" name[12,19]
        value[0]: Number[20,21] value=1 integer value[20,21]
        value[1]: Comma[21,22] value=","
        value[2]: Number[22,23] value=1 integer value[22,23]
        value[3]: Comma[23,24] value=","
        value[4]: Number[24,27] value=1.5 value[24,27]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale3d(1, 1, 1.5);
}

```

## prints {"mode":"minify"}: code

```
a{transform:scaleZ(1.5)}
```

## prints {"mode":"copy"}: code

```
a{transform:scale3d(1,1,1.5)}
```
