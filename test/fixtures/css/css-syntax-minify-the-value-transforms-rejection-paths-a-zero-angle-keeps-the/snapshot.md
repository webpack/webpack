## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,21|12,20] dimension[21,25|21,22|22,25]integer comma[25,26] number[26,27]integer comma[27,28] number[28,29]integer comma[29,30] dimension[30,35|30,32|32,35]integer right-parenthesis[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,36] name="transform" name[2,11] value[12,36]
      value: Function[12,36] name="rotate3d" name[12,20]
        value[0]: Dimension[21,25] name="deg" value=0 integer name[22,25] value[21,22]
        value[1]: Comma[25,26] value=","
        value[2]: Number[26,27] value=0 integer value[26,27]
        value[3]: Comma[27,28] value=","
        value[4]: Number[28,29] value=1 integer value[28,29]
        value[5]: Comma[29,30] value=","
        value[6]: Dimension[30,35] name="deg" value=45 integer name[32,35] value[30,32]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: rotate3d(0deg, 0, 1, 45deg);
}

```

## prints {"mode":"minify"}: code

```
a{transform:rotate3d(0deg,0,1,45deg)}
```

## prints {"mode":"copy"}: code

```
a{transform:rotate3d(0deg,0,1,45deg)}
```
