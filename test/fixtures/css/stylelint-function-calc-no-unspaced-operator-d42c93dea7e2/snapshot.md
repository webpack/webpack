## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] dimension[18,24|18,19|19,24]integer whitespace[24,25] dimension[25,28|25,26|26,28]integer right-parenthesis[28,29] whitespace[29,30] function[30,35|30,34] dimension[35,42|35,36|36,42]integer whitespace[42,43] dimension[43,46|43,44|44,46]integer right-parenthesis[46,47] whitespace[47,48] function[48,53|48,52] dimension[53,60|53,54|54,60]integer whitespace[60,61] dimension[61,64|61,62|62,64]integer right-parenthesis[64,65] semicolon[65,66] whitespace[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: QualifiedRule[0,68] block[2,68]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,65] name="padding" name[4,11] value[13,65]
      value[0]: Function[13,29] name="calc" name[13,17]
        value[0]: Dimension[18,24] name="#-" value=1 integer name[19,24] value[18,19]
        value[1]: Whitespace[24,25] value=" "
        value[2]: Dimension[25,28] name="px" value=2 integer name[26,28] value[25,26]
      value[1]: Whitespace[29,30] value=" "
      value[2]: Function[30,47] name="calc" name[30,34]
        value[0]: Dimension[35,42] name="#a-" value=1 integer name[36,42] value[35,36]
        value[1]: Whitespace[42,43] value=" "
        value[2]: Dimension[43,46] name="px" value=2 integer name[44,46] value[43,44]
      value[3]: Whitespace[47,48] value=" "
      value[4]: Function[48,65] name="calc" name[48,52]
        value[0]: Dimension[53,60] name="#g-" value=1 integer name[54,60] value[53,54]
        value[1]: Whitespace[60,61] value=" "
        value[2]: Dimension[61,64] name="px" value=2 integer name[62,64] value[61,62]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: calc(1\23 - 2px) calc(1\23 a- 2px) calc(1\23 g- 2px);
}

```

## prints {"mode":"minify"}: code

```
a{padding:calc(1\23 - 2px)calc(1\23 a- 2px)calc(1\23 g- 2px)}
```

## prints {"mode":"copy"}: code

```
a { padding: calc(1\23 - 2px) calc(1\23 a- 2px) calc(1\23 g- 2px); }
```
