## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,15|9,14] dimension[15,19|15,16|16,19]integer comma[19,20] whitespace[20,21] dimension[21,24|21,22|22,24]integer whitespace[24,25] delim[25,26] whitespace[26,27] dimension[27,31|27,28|28,31]integer comma[31,32] whitespace[32,33] dimension[33,37|33,34|34,37]integer right-parenthesis[37,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,38] name="top" name[4,7] value[9,38]
      value: Function[9,38] name="clamp" name[9,14]
        value[0]: Dimension[15,19] name="rem" value=1 integer name[16,19] value[15,16]
        value[1]: Comma[19,20] value=","
        value[2]: Whitespace[20,21] value=" "
        value[3]: Dimension[21,24] name="vw" value=1 integer name[22,24] value[21,22]
        value[4]: Whitespace[24,25] value=" "
        value[5]: Delim[25,26] value="+"
        value[6]: Whitespace[26,27] value=" "
        value[7]: Dimension[27,31] name="rem" value=1 integer name[28,31] value[27,28]
        value[8]: Comma[31,32] value=","
        value[9]: Whitespace[32,33] value=" "
        value[10]: Dimension[33,37] name="rem" value=3 integer name[34,37] value[33,34]
```

## prints {"mode":"beautify"}: code

```
a {
  top: clamp(1rem, 1vw + 1rem, 3rem);
}

```

## prints {"mode":"minify"}: code

```
a{top:clamp(1rem,1vw + 1rem,3rem)}
```

## prints {"mode":"copy"}: code

```
a { top: clamp(1rem, 1vw + 1rem, 3rem); }
```
