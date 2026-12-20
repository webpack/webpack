## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,17|12,16] function[17,21|17,20] dimension[21,25|21,23|23,25]integer comma[25,26] whitespace[26,27] dimension[27,30|27,28|28,30]integer right-parenthesis[30,31] whitespace[31,32] delim[32,33] whitespace[33,34] number[34,35]integer whitespace[35,36] delim[36,37] whitespace[37,38] dimension[38,41|38,39|39,41]integer right-parenthesis[41,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="height" name[4,10] value[12,42]
      value: Function[12,42] name="calc" name[12,16]
        value[0]: Function[17,31] name="max" name[17,20]
          value[0]: Dimension[21,25] name="px" value=10 integer name[23,25] value[21,23]
          value[1]: Comma[25,26] value=","
          value[2]: Whitespace[26,27] value=" "
          value[3]: Dimension[27,30] name="px" value=5 integer name[28,30] value[27,28]
        value[1]: Whitespace[31,32] value=" "
        value[2]: Delim[32,33] value="+"
        value[3]: Whitespace[33,34] value=" "
        value[4]: Number[34,35] value=2 integer value[34,35]
        value[5]: Whitespace[35,36] value=" "
        value[6]: Delim[36,37] value="+"
        value[7]: Whitespace[37,38] value=" "
        value[8]: Dimension[38,41] name="px" value=3 integer name[39,41] value[38,39]
```

## prints {"mode":"beautify"}: code

```
a {
  height: calc(max(10px, 5px) + 2 + 3px);
}

```

## prints {"mode":"minify"}: code

```
a{height:calc(13px + 2)}
```

## prints {"mode":"copy"}: code

```
a { height: calc(max(10px, 5px) + 2 + 3px); }
```
