## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] number[12,13]integer whitespace[13,14] dimension[14,18|14,16|16,18]integer whitespace[18,19] dimension[19,23|19,20|20,23]integer whitespace[23,24] dimension[24,27|24,25|25,27]integer semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="margin" name[4,10] value[12,27]
      value[0]: Number[12,13] value=0 integer value[12,13]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,18] name="PX" value=10 integer name[16,18] value[14,16]
      value[3]: Whitespace[18,19] value=" "
      value[4]: Dimension[19,23] name="rem" value=5 integer name[20,23] value[19,20]
      value[5]: Whitespace[23,24] value=" "
      value[6]: Dimension[24,27] name="in" value=2 integer name[25,27] value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0 10px 5rem 2in;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0 10px 5rem 2in}
```

## prints {"mode":"copy"}: code

```
a { margin: 0 10PX 5rem 2in; }
```
