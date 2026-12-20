## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] dimension[18,22|18,19|19,22]integer right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="transform" name[2,11] value[12,23]
      value: Function[12,23] name="skewx" name[12,17]
        value: Dimension[18,22] name="deg" value=1 integer name[19,22] value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: skewX(1deg);
}

```

## prints {"mode":"minify"}: code

```
a{transform:skew(1deg)}
```

## prints {"mode":"copy"}: code

```
a{transform:skewx(1deg)}
```
