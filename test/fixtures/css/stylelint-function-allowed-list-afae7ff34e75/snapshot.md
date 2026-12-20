## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,15|11,13|13,15]integer semicolon[15,16] whitespace[16,17] ident[17,23] colon[23,24] whitespace[24,25] dimension[25,29|25,27|27,29]integer semicolon[29,30] whitespace[30,31] ident[31,36] colon[36,37] whitespace[37,38] function[38,42|38,41] percentage[42,45|42,44]integer comma[45,46] whitespace[46,47] dimension[47,51|47,49|49,51]integer right-parenthesis[51,52] semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[2,55]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="width" name[4,9] value[11,15]
      value: Dimension[11,15] name="px" value=10 integer name[13,15] value[11,13]
    declarations[1]: Declaration[17,29] name="height" name[17,23] value[25,29]
      value: Dimension[25,29] name="px" value=10 integer name[27,29] value[25,27]
    declarations[2]: Declaration[31,52] name="width" name[31,36] value[38,52]
      value: Function[38,52] name="min" name[38,41]
        value[0]: Percentage[42,45] value=50 integer value[42,44]
        value[1]: Comma[45,46] value=","
        value[2]: Whitespace[46,47] value=" "
        value[3]: Dimension[47,51] name="px" value=10 integer name[49,51] value[47,49]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 10px;
  height: 10px;
  width: min(50%, 10px);
}

```

## prints {"mode":"minify"}: code

```
a{width:10px;height:10px;width:min(50%,10px)}
```

## prints {"mode":"copy"}: code

```
a { width: 10px; height: 10px; width: min(50%, 10px); }
```
