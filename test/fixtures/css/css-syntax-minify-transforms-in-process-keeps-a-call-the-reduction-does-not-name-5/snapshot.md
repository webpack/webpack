## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,20|12,19] number[20,21]integer comma[21,22] number[22,23]integer right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="transform" name[2,11] value[12,24]
      value: Function[12,24] name="scale3d" name[12,19]
        value[0]: Number[20,21] value=1 integer value[20,21]
        value[1]: Comma[21,22] value=","
        value[2]: Number[22,23] value=2 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale3d(1, 2);
}

```

## prints {"mode":"minify"}: code

```
a{transform:scale3d(1,2)}
```

## prints {"mode":"copy"}: code

```
a{transform:scale3d(1,2)}
```
