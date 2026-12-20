## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,20|12,19] dimension[20,24|20,21|21,24]integer comma[24,25] dimension[25,29|25,26|26,29]integer right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="transform" name[2,11] value[12,30]
      value: Function[12,30] name="rotateZ" name[12,19]
        value[0]: Dimension[20,24] name="deg" value=1 integer name[21,24] value[20,21]
        value[1]: Comma[24,25] value=","
        value[2]: Dimension[25,29] name="deg" value=2 integer name[26,29] value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: rotateZ(1deg, 2deg);
}

```

## prints {"mode":"minify"}: code

```
a{transform:rotateZ(1deg,2deg)}
```

## prints {"mode":"copy"}: code

```
a{transform:rotateZ(1deg,2deg)}
```
