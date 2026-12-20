## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,17|12,16] dimension[17,21|17,18|18,21]integer comma[21,22] dimension[22,26|22,23|23,26]integer right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="transform" name[2,11] value[12,27]
      value: Function[12,27] name="skew" name[12,16]
        value[0]: Dimension[17,21] name="deg" value=0 integer name[18,21] value[17,18]
        value[1]: Comma[21,22] value=","
        value[2]: Dimension[22,26] name="deg" value=0 integer name[23,26] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: skew(0deg, 0deg);
}

```

## prints {"mode":"minify"}: code

```
a{transform:skew(0,0)}
```

## prints {"mode":"copy"}: code

```
a{transform:skew(0deg,0deg)}
```
