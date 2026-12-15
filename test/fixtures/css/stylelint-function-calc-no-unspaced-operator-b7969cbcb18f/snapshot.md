## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] dimension[18,21|18,19|19,21]integer whitespace[21,22] delim[22,23] whitespace[23,24] dimension[24,27|24,25|25,27]integer right-parenthesis[27,28] whitespace[28,29] function[29,34|29,33] dimension[34,37|34,35|35,37]integer whitespace[37,38] delim[38,39] whitespace[39,40] dimension[40,43|40,41|41,43]integer right-parenthesis[43,44] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,44] name="padding" name[4,11] value[13,44]
      value[0]: Function[13,28] name="calc" name[13,17]
        value[0]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Delim[22,23] value="-"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Dimension[24,27] name="px" value=2 integer name[25,27] value[24,25]
      value[1]: Whitespace[28,29] value=" "
      value[2]: Function[29,44] name="calc" name[29,33]
        value[0]: Dimension[34,37] name="px" value=1 integer name[35,37] value[34,35]
        value[1]: Whitespace[37,38] value=" "
        value[2]: Delim[38,39] value="-"
        value[3]: Whitespace[39,40] value=" "
        value[4]: Dimension[40,43] name="px" value=2 integer name[41,43] value[40,41]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: calc(1px - 2px) calc(1px - 2px);
}

```

## prints {"mode":"minify"}: code

```
a{padding:calc(-1px)}
```

## prints {"mode":"copy"}: code

```
a { padding: calc(1px - 2px) calc(1px - 2px); }
```
