## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,19|12,18] number[19,20]integer comma[20,21] number[21,22]integer comma[22,23] number[23,24]integer comma[24,25] number[25,26]integer comma[26,27] number[27,28]integer comma[28,29] number[29,30]integer right-parenthesis[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="transform" name[2,11] value[12,31]
      value: Function[12,31] name="matrix" name[12,18]
        value[0]: Number[19,20] value=0 integer value[19,20]
        value[1]: Comma[20,21] value=","
        value[2]: Number[21,22] value=2 integer value[21,22]
        value[3]: Comma[22,23] value=","
        value[4]: Number[23,24] value=3 integer value[23,24]
        value[5]: Comma[24,25] value=","
        value[6]: Number[25,26] value=0 integer value[25,26]
        value[7]: Comma[26,27] value=","
        value[8]: Number[27,28] value=0 integer value[27,28]
        value[9]: Comma[28,29] value=","
        value[10]: Number[29,30] value=0 integer value[29,30]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: matrix(0, 2, 3, 0, 0, 0);
}

```

## prints {"mode":"minify"}: code

```
a{transform:matrix(0,2,3,0,0,0)}
```

## prints {"mode":"copy"}: code

```
a{transform:matrix(0,2,3,0,0,0)}
```
