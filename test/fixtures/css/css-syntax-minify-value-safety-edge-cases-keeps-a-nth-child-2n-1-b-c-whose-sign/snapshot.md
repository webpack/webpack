## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] delim[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer number[16,18]integer right-parenthesis[18,19] left-curly-bracket[19,20] ident[20,21] colon[21,22] ident[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[19,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,19] name="nth-child" name[2,11]
      value[0]: Delim[12,13] value="-"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="n" value=2 integer name[15,16] value[14,15]
      value[3]: Number[16,18] value=1 integer value[16,18]
    declarations: Declaration[20,23] name="b" name[20,21] value[22,23]
      value: Ident[22,23] value="c"
```

## prints {"mode":"beautify"}: code

```
a:nth-child(- 2n+1) {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a:nth-child(- 2n+1){b:c}
```

## prints {"mode":"copy"}: code

```
a:nth-child(- 2n+1){b:c}
```
