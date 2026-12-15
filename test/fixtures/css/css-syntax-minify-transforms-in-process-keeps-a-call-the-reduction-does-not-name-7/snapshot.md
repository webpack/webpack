## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,21|12,20] number[21,22]integer comma[22,23] number[23,24]integer comma[24,25] number[25,26]integer right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="transform" name[2,11] value[12,27]
      value: Function[12,27] name="rotate3d" name[12,20]
        value[0]: Number[21,22] value=0 integer value[21,22]
        value[1]: Comma[22,23] value=","
        value[2]: Number[23,24] value=0 integer value[23,24]
        value[3]: Comma[24,25] value=","
        value[4]: Number[25,26] value=1 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: rotate3d(0, 0, 1);
}

```

## prints {"mode":"minify"}: code

```
a{transform:rotate3d(0,0,1)}
```

## prints {"mode":"copy"}: code

```
a{transform:rotate3d(0,0,1)}
```
