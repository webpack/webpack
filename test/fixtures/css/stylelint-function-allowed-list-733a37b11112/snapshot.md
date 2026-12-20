## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,15|11,13|13,15]integer semicolon[15,16] whitespace[16,17] ident[17,22] colon[22,23] whitespace[23,24] function[24,28|24,27] percentage[28,31|28,30]integer comma[31,32] whitespace[32,33] dimension[33,37|33,35|35,37]integer right-parenthesis[37,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="width" name[4,9] value[11,15]
      value: Dimension[11,15] name="px" value=10 integer name[13,15] value[11,13]
    declarations[1]: Declaration[17,38] name="width" name[17,22] value[24,38]
      value: Function[24,38] name="min" name[24,27]
        value[0]: Percentage[28,31] value=50 integer value[28,30]
        value[1]: Comma[31,32] value=","
        value[2]: Whitespace[32,33] value=" "
        value[3]: Dimension[33,37] name="px" value=10 integer name[35,37] value[33,35]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 10px;
  width: min(50%, 10px);
}

```

## prints {"mode":"minify"}: code

```
a{width:10px;width:min(50%,10px)}
```

## prints {"mode":"copy"}: code

```
a { width: 10px; width: min(50%, 10px); }
```
