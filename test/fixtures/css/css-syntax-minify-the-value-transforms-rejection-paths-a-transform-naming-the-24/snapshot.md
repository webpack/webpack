## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,21|12,20] number[21,22]integer comma[22,23] number[23,24]integer comma[24,25] number[25,27]integer comma[27,28] dimension[28,33|28,30|30,33]integer right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="transform" name[2,11] value[12,34]
      value: Function[12,34] name="rotate3d" name[12,20]
        value[0]: Number[21,22] value=0 integer value[21,22]
        value[1]: Comma[22,23] value=","
        value[2]: Number[23,24] value=0 integer value[23,24]
        value[3]: Comma[24,25] value=","
        value[4]: Number[25,27] value=-1 integer value[25,27]
        value[5]: Comma[27,28] value=","
        value[6]: Dimension[28,33] name="deg" value=37 integer name[30,33] value[28,30]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: rotate3d(0, 0, -1, 37deg);
}

```

## prints {"mode":"minify"}: code

```
a{transform:rotate3d(0,0,-1,37deg)}
```

## prints {"mode":"copy"}: code

```
a{transform:rotate3d(0,0,-1,37deg)}
```
