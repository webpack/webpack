## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,19|12,18] number[19,20]integer comma[20,21] number[21,22]integer comma[22,23] number[23,24]integer comma[24,25] number[25,26]integer comma[26,27] dimension[27,31|27,29|29,31]integer comma[31,32] number[32,33]integer right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="transform" name[2,11] value[12,34]
      value: Function[12,34] name="matrix" name[12,18]
        value[0]: Number[19,20] value=1 integer value[19,20]
        value[1]: Comma[20,21] value=","
        value[2]: Number[21,22] value=0 integer value[21,22]
        value[3]: Comma[22,23] value=","
        value[4]: Number[23,24] value=0 integer value[23,24]
        value[5]: Comma[24,25] value=","
        value[6]: Number[25,26] value=1 integer value[25,26]
        value[7]: Comma[26,27] value=","
        value[8]: Dimension[27,31] name="px" value=10 integer name[29,31] value[27,29]
        value[9]: Comma[31,32] value=","
        value[10]: Number[32,33] value=0 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: matrix(1, 0, 0, 1, 10px, 0);
}

```

## prints {"mode":"minify"}: code

```
a{transform:matrix(1,0,0,1,10px,0)}
```

## prints {"mode":"copy"}: code

```
a{transform:matrix(1,0,0,1,10px,0)}
```
