## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] number[18,19]integer comma[19,20] number[20,22]integer right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="transform" name[2,11] value[12,23]
      value: Function[12,23] name="scale" name[12,17]
        value[0]: Number[18,19] value=1 integer value[18,19]
        value[1]: Comma[19,20] value=","
        value[2]: Number[20,22] value=-1 integer value[20,22]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale(1, -1);
}

```

## prints {"mode":"minify"}: code

```
a{transform:scaleY(-1)}
```

## prints {"mode":"copy"}: code

```
a{transform:scale(1,-1)}
```
