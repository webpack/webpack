## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,20|12,19] dimension[20,25|20,22|22,25]integer right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="transform" name[2,11] value[12,26]
      value: Function[12,26] name="rotateZ" name[12,19]
        value: Dimension[20,25] name="deg" value=37 integer name[22,25] value[20,22]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: rotateZ(37deg);
}

```

## prints {"mode":"minify"}: code

```
a{transform:rotate(37deg)}
```

## prints {"mode":"copy"}: code

```
a{transform:rotateZ(37deg)}
```
