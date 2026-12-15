## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,14|2,13] dimension[14,18|14,15|15,18]integer right-parenthesis[18,19] left-curly-bracket[19,20] ident[20,21] colon[21,22] ident[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[19,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,19] name="nth-of-type" name[2,13]
      value: Dimension[14,18] name="n-1" value=2 integer name[15,18] value[14,15]
    declarations: Declaration[20,23] name="b" name[20,21] value[22,23]
      value: Ident[22,23] value="c"
```

## prints {"mode":"beautify"}: code

```
a:nth-of-type(2n-1) {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a:nth-of-type(odd){b:c}
```

## prints {"mode":"copy"}: code

```
a:nth-of-type(2n-1){b:c}
```
