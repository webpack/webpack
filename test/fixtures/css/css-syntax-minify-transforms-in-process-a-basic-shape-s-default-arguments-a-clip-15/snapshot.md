## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,20|12,19] ident[20,27] comma[27,28] whitespace[28,29] number[29,30]integer whitespace[30,31] number[31,32]integer comma[32,33] whitespace[33,34] dimension[34,37|34,35|35,37]integer whitespace[37,38] dimension[38,41|38,39|39,41]integer comma[41,42] whitespace[42,43] number[43,44]integer whitespace[44,45] dimension[45,48|45,46|46,48]integer right-parenthesis[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,49] name="clip-path" name[2,11] value[12,49]
      value: Function[12,49] name="polygon" name[12,19]
        value[0]: Ident[20,27] value="nonzero"
        value[1]: Comma[27,28] value=","
        value[2]: Whitespace[28,29] value=" "
        value[3]: Number[29,30] value=0 integer value[29,30]
        value[4]: Whitespace[30,31] value=" "
        value[5]: Number[31,32] value=0 integer value[31,32]
        value[6]: Comma[32,33] value=","
        value[7]: Whitespace[33,34] value=" "
        value[8]: Dimension[34,37] name="px" value=1 integer name[35,37] value[34,35]
        value[9]: Whitespace[37,38] value=" "
        value[10]: Dimension[38,41] name="px" value=1 integer name[39,41] value[38,39]
        value[11]: Comma[41,42] value=","
        value[12]: Whitespace[42,43] value=" "
        value[13]: Number[43,44] value=0 integer value[43,44]
        value[14]: Whitespace[44,45] value=" "
        value[15]: Dimension[45,48] name="px" value=1 integer name[46,48] value[45,46]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: polygon(nonzero, 0 0, 1px 1px, 0 1px);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:polygon(0 0,1px 1px,0 1px)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:polygon(nonzero, 0 0, 1px 1px, 0 1px)}
```
