## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,19|12,18] number[19,20]integer comma[20,21] number[21,23]integer comma[23,24] number[24,25]integer comma[25,26] number[26,27]integer comma[27,28] number[28,29]integer comma[29,30] number[30,31]integer right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="transform" name[2,11] value[12,32]
      value: Function[12,32] name="matrix" name[12,18]
        value[0]: Number[19,20] value=0 integer value[19,20]
        value[1]: Comma[20,21] value=","
        value[2]: Number[21,23] value=-1 integer value[21,23]
        value[3]: Comma[23,24] value=","
        value[4]: Number[24,25] value=1 integer value[24,25]
        value[5]: Comma[25,26] value=","
        value[6]: Number[26,27] value=0 integer value[26,27]
        value[7]: Comma[27,28] value=","
        value[8]: Number[28,29] value=0 integer value[28,29]
        value[9]: Comma[29,30] value=","
        value[10]: Number[30,31] value=0 integer value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: matrix(0, -1, 1, 0, 0, 0);
}

```

## prints {"mode":"minify"}: code

```
a{transform:rotate(270deg)}
```

## prints {"mode":"copy"}: code

```
a{transform:matrix(0,-1,1,0,0,0)}
```
