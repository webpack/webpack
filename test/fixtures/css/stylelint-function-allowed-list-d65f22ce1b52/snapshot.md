## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,16|12,14|14,16]integer semicolon[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] function[26,30|26,29] dimension[30,34|30,32|32,34]integer comma[34,35] whitespace[35,36] percentage[36,39|36,38]integer right-parenthesis[39,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,16] name="height" name[4,10] value[12,16]
      value: Dimension[12,16] name="px" value=10 integer name[14,16] value[12,14]
    declarations[1]: Declaration[18,40] name="height" name[18,24] value[26,40]
      value: Function[26,40] name="max" name[26,29]
        value[0]: Dimension[30,34] name="px" value=10 integer name[32,34] value[30,32]
        value[1]: Comma[34,35] value=","
        value[2]: Whitespace[35,36] value=" "
        value[3]: Percentage[36,39] value=50 integer value[36,38]
```

## prints {"mode":"beautify"}: code

```
a {
  height: 10px;
  height: max(10px, 50%);
}

```

## prints {"mode":"minify"}: code

```
a{height:10px;height:max(10px,50%)}
```

## prints {"mode":"copy"}: code

```
a { height: 10px; height: max(10px, 50%); }
```
