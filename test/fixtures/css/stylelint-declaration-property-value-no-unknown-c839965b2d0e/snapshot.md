## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] function[16,22|16,21] dimension[22,25|22,23|23,25]integer comma[25,26] whitespace[26,27] dimension[27,31|27,29|29,31]integer comma[31,32] whitespace[32,33] dimension[33,37|33,35|35,37]integer right-parenthesis[37,38] whitespace[38,39] delim[39,40] whitespace[40,41] dimension[41,44|41,42|42,44]integer right-parenthesis[44,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,45] name="width" name[4,9] value[11,45]
      value: Function[11,45] name="calc" name[11,15]
        value[0]: Function[16,38] name="clamp" name[16,21]
          value[0]: Dimension[22,25] name="px" value=5 integer name[23,25] value[22,23]
          value[1]: Comma[25,26] value=","
          value[2]: Whitespace[26,27] value=" "
          value[3]: Dimension[27,31] name="px" value=10 integer name[29,31] value[27,29]
          value[4]: Comma[31,32] value=","
          value[5]: Whitespace[32,33] value=" "
          value[6]: Dimension[33,37] name="px" value=15 integer name[35,37] value[33,35]
        value[1]: Whitespace[38,39] value=" "
        value[2]: Delim[39,40] value="+"
        value[3]: Whitespace[40,41] value=" "
        value[4]: Dimension[41,44] name="px" value=5 integer name[42,44] value[41,42]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(clamp(5px, 10px, 15px) + 5px);
}

```

## prints {"mode":"minify"}: code

```
a{width:15px}
```

## prints {"mode":"copy"}: code

```
a { width: calc(clamp(5px, 10px, 15px) + 5px); }
```
