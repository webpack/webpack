## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer semicolon[16,17] ident[17,30] colon[30,31] dimension[31,34|31,32|32,34]integer semicolon[34,35] ident[35,46] colon[46,47] dimension[47,50|47,48|48,50]integer semicolon[50,51] ident[51,63] colon[63,64] dimension[64,67|64,65|65,67]integer right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: QualifiedRule[0,68] block[1,68]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="margin-top" name[2,12] value[13,16]
      value: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
    declarations[1]: Declaration[17,34] name="margin-bottom" name[17,30] value[31,34]
      value: Dimension[31,34] name="px" value=1 integer name[32,34] value[31,32]
    declarations[2]: Declaration[35,50] name="margin-left" name[35,46] value[47,50]
      value: Dimension[47,50] name="px" value=2 integer name[48,50] value[47,48]
    declarations[3]: Declaration[51,67] name="margin-right" name[51,63] value[64,67]
      value: Dimension[64,67] name="px" value=2 integer name[65,67] value[64,65]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: 1px;
  margin-bottom: 1px;
  margin-left: 2px;
  margin-right: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1px 2px}
```

## prints {"mode":"minify","transforms":{"mergeLonghands":false}}: code

```
a{margin-top:1px;margin-bottom:1px;margin-left:2px;margin-right:2px}
```

## prints {"mode":"copy"}: code

```
a{margin-top:1px;margin-bottom:1px;margin-left:2px;margin-right:2px}
```
