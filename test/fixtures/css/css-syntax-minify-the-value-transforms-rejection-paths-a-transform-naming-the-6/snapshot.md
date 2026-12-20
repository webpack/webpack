## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] number[18,20]integer comma[20,21] number[21,22]integer right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="transform" name[2,11] value[12,23]
      value: Function[12,23] name="scale" name[12,17]
        value[0]: Number[18,20] value=-1 integer value[18,20]
        value[1]: Comma[20,21] value=","
        value[2]: Number[21,22] value=1 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale(-1, 1);
}

```

## prints {"mode":"minify"}: code

```
a{transform:scaleX(-1)}
```

## prints {"mode":"copy"}: code

```
a{transform:scale(-1,1)}
```
