## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] dimension[16,19|16,17|17,19]integer whitespace[19,20] delim[20,21] ident[21,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="margin" important name[4,10] value[12,19]
      value[0]: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1px 1px !important;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1px!important}
```

## prints {"mode":"copy"}: code

```
a { margin: 1px 1px !important; }
```
