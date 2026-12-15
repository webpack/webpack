## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,39|13,38] ident[39,42] whitespace[42,43] number[43,44]integer comma[44,45] ident[45,48] whitespace[48,49] dimension[49,53|49,51|51,53]integer comma[53,54] ident[54,58] whitespace[58,59] dimension[59,63|59,61|61,63]integer comma[63,64] ident[64,68] whitespace[68,69] dimension[69,73|69,71|71,73]integer right-parenthesis[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: QualifiedRule[0,75] block[1,75]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,74] name="background" name[2,12] value[13,74]
      value: Function[13,74] name="repeating-linear-gradient" name[13,38]
        value[0]: Ident[39,42] value="red"
        value[1]: Whitespace[42,43] value=" "
        value[2]: Number[43,44] value=0 integer value[43,44]
        value[3]: Comma[44,45] value=","
        value[4]: Ident[45,48] value="red"
        value[5]: Whitespace[48,49] value=" "
        value[6]: Dimension[49,53] name="px" value=10 integer name[51,53] value[49,51]
        value[7]: Comma[53,54] value=","
        value[8]: Ident[54,58] value="blue"
        value[9]: Whitespace[58,59] value=" "
        value[10]: Dimension[59,63] name="px" value=10 integer name[61,63] value[59,61]
        value[11]: Comma[63,64] value=","
        value[12]: Ident[64,68] value="blue"
        value[13]: Whitespace[68,69] value=" "
        value[14]: Dimension[69,73] name="px" value=20 integer name[71,73] value[69,71]
```

## prints {"mode":"beautify"}: code

```
a {
  background: repeating-linear-gradient(red 0, red 10px, blue 10px, blue 20px);
}

```

## prints {"mode":"minify"}: code

```
a{background:repeating-linear-gradient(red 0 10px,blue 10px 20px)}
```

## prints {"mode":"copy"}: code

```
a{background:repeating-linear-gradient(red 0,red 10px,blue 10px,blue 20px)}
```
