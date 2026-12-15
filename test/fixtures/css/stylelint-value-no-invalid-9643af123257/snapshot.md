## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,18|12,17] dimension[18,21|18,19|19,21]integer comma[21,22] whitespace[22,23] number[23,24]integer whitespace[24,25] delim[25,26] whitespace[26,27] dimension[27,30|27,28|28,30]integer comma[30,31] whitespace[31,32] dimension[32,36|32,34|34,36]integer right-parenthesis[36,37] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="height" name[4,10] value[12,37]
      value: Function[12,37] name="clamp" name[12,17]
        value[0]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
        value[1]: Comma[21,22] value=","
        value[2]: Whitespace[22,23] value=" "
        value[3]: Number[23,24] value=2 integer value[23,24]
        value[4]: Whitespace[24,25] value=" "
        value[5]: Delim[25,26] value="+"
        value[6]: Whitespace[26,27] value=" "
        value[7]: Dimension[27,30] name="px" value=3 integer name[28,30] value[27,28]
        value[8]: Comma[30,31] value=","
        value[9]: Whitespace[31,32] value=" "
        value[10]: Dimension[32,36] name="px" value=10 integer name[34,36] value[32,34]
```

## prints {"mode":"beautify"}: code

```
a {
  height: clamp(1px, 2 + 3px, 10px);
}

```

## prints {"mode":"minify"}: code

```
a{height:clamp(1px,2 + 3px,10px)}
```

## prints {"mode":"copy"}: code

```
a { height: clamp(1px, 2 + 3px, 10px); }
```
