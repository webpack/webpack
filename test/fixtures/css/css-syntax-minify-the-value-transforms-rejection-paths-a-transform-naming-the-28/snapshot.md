## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,21|12,20] number[21,22]integer comma[22,23] number[23,24]integer comma[24,25] number[25,26]integer comma[26,27] dimension[27,32|27,29|29,32]integer right-parenthesis[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="transform" name[2,11] value[12,33]
      value: Function[12,33] name="rotate3d" name[12,20]
        value[0]: Number[21,22] value=1 integer value[21,22]
        value[1]: Comma[22,23] value=","
        value[2]: Number[23,24] value=1 integer value[23,24]
        value[3]: Comma[24,25] value=","
        value[4]: Number[25,26] value=0 integer value[25,26]
        value[5]: Comma[26,27] value=","
        value[6]: Dimension[27,32] name="deg" value=37 integer name[29,32] value[27,29]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: rotate3d(1, 1, 0, 37deg);
}

```

## prints {"mode":"minify"}: code

```
a{transform:rotate3d(1,1,0,37deg)}
```

## prints {"mode":"copy"}: code

```
a{transform:rotate3d(1,1,0,37deg)}
```
