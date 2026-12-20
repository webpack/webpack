## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,20|12,19] number[20,21]integer comma[21,22] number[22,23]integer comma[23,24] number[24,25]integer right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="transform" name[2,11] value[12,26]
      value: Function[12,26] name="scale3d" name[12,19]
        value[0]: Number[20,21] value=2 integer value[20,21]
        value[1]: Comma[21,22] value=","
        value[2]: Number[22,23] value=3 integer value[22,23]
        value[3]: Comma[23,24] value=","
        value[4]: Number[24,25] value=4 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale3d(2, 3, 4);
}

```

## prints {"mode":"minify"}: code

```
a{transform:scale3d(2,3,4)}
```

## prints {"mode":"copy"}: code

```
a{transform:scale3d(2,3,4)}
```
