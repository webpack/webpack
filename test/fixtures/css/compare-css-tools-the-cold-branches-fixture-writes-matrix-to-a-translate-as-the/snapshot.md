## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,19|12,18] number[19,20]integer comma[20,21] number[21,22]integer comma[22,23] number[23,24]integer comma[24,25] number[25,26]integer comma[26,27] number[27,29]integer comma[29,30] number[30,32]integer right-parenthesis[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="transform" name[2,11] value[12,33]
      value: Function[12,33] name="matrix" name[12,18]
        value[0]: Number[19,20] value=1 integer value[19,20]
        value[1]: Comma[20,21] value=","
        value[2]: Number[21,22] value=0 integer value[21,22]
        value[3]: Comma[22,23] value=","
        value[4]: Number[23,24] value=0 integer value[23,24]
        value[5]: Comma[24,25] value=","
        value[6]: Number[25,26] value=1 integer value[25,26]
        value[7]: Comma[26,27] value=","
        value[8]: Number[27,29] value=10 integer value[27,29]
        value[9]: Comma[29,30] value=","
        value[10]: Number[30,32] value=20 integer value[30,32]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: matrix(1, 0, 0, 1, 10, 20);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(10px,20px)}
```

## prints {"mode":"copy"}: code

```
a{transform:matrix(1,0,0,1,10,20)}
```
