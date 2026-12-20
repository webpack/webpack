## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,22|12,21] dimension[22,25|22,23|23,25]integer right-parenthesis[25,26] whitespace[26,27] function[27,33|27,32] number[33,34]integer right-parenthesis[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="transform" name[2,11] value[12,35]
      value[0]: Function[12,26] name="translate" name[12,21]
        value: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
      value[1]: Whitespace[26,27] value=" "
      value[2]: Function[27,35] name="scale" name[27,32]
        value: Number[33,34] value=2 integer value[33,34]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(1px) scale(2);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(1px)scale(2)}
```

## prints {"mode":"minify","environment":{"browsers":["ie 9"]}}: code

```
a{-ms-transform:translate(1px) scale(2);transform:translate(1px) scale(2)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate(1px) scale(2)}
```
