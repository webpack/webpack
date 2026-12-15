## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,21|15,20] dimension[21,25|21,22|22,25]integer comma[25,26] whitespace[26,27] dimension[27,30|27,28|28,30]integer whitespace[30,31] delim[31,32] whitespace[32,33] dimension[33,37|33,34|34,37]integer comma[37,38] whitespace[38,39] dimension[39,43|39,40|40,43]integer right-parenthesis[43,44] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,44] name="font-size" name[4,13] value[15,44]
      value: Function[15,44] name="clamp" name[15,20]
        value[0]: Dimension[21,25] name="rem" value=1 integer name[22,25] value[21,22]
        value[1]: Comma[25,26] value=","
        value[2]: Whitespace[26,27] value=" "
        value[3]: Dimension[27,30] name="vw" value=1 integer name[28,30] value[27,28]
        value[4]: Whitespace[30,31] value=" "
        value[5]: Delim[31,32] value="+"
        value[6]: Whitespace[32,33] value=" "
        value[7]: Dimension[33,37] name="rem" value=1 integer name[34,37] value[33,34]
        value[8]: Comma[37,38] value=","
        value[9]: Whitespace[38,39] value=" "
        value[10]: Dimension[39,43] name="rem" value=3 integer name[40,43] value[39,40]
```

## prints {"mode":"beautify"}: code

```
a {
  font-size: clamp(1rem, 1vw + 1rem, 3rem);
}

```

## prints {"mode":"minify"}: code

```
a{font-size:clamp(1rem,1vw + 1rem,3rem)}
```

## prints {"mode":"copy"}: code

```
a { font-size: clamp(1rem, 1vw + 1rem, 3rem); }
```
