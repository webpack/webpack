## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,13|9,12] dimension[13,16|13,14|14,16]integer whitespace[16,17] delim[17,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer comma[22,23] whitespace[23,24] dimension[24,27|24,25|25,27]integer right-parenthesis[27,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="top" name[4,7] value[9,28]
      value: Function[9,28] name="min" name[9,12]
        value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
        value[1]: Whitespace[16,17] value=" "
        value[2]: Delim[17,18] value="+"
        value[3]: Whitespace[18,19] value=" "
        value[4]: Dimension[19,22] name="px" value=2 integer name[20,22] value[19,20]
        value[5]: Comma[22,23] value=","
        value[6]: Whitespace[23,24] value=" "
        value[7]: Dimension[24,27] name="px" value=5 integer name[25,27] value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  top: min(1px + 2px, 5px);
}

```

## prints {"mode":"minify"}: code

```
a{top:3px}
```

## prints {"mode":"copy"}: code

```
a { top: min(1px + 2px, 5px); }
```
