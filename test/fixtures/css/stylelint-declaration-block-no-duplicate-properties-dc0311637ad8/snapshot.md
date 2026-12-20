## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,17|12,14|14,17]integer whitespace[17,18] dimension[18,23|18,20|20,23]integer whitespace[23,24] dimension[24,29|24,26|26,29]integer semicolon[29,30] whitespace[30,31] ident[31,37] colon[37,38] whitespace[38,39] dimension[39,43|39,41|41,43]integer whitespace[43,44] dimension[44,48|44,46|46,48]integer semicolon[48,49] whitespace[49,50] ident[50,57] colon[57,58] whitespace[58,59] number[59,60]integer semicolon[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[2,63]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,29] name="margin" name[4,10] value[12,29]
      value[0]: Dimension[12,17] name="dvh" value=10 integer name[14,17] value[12,14]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Dimension[18,23] name="dvw" value=10 integer name[20,23] value[18,20]
      value[3]: Whitespace[23,24] value=" "
      value[4]: Dimension[24,29] name="dvh" value=10 integer name[26,29] value[24,26]
    declarations[1]: Declaration[31,48] name="margin" name[31,37] value[39,48]
      value[0]: Dimension[39,43] name="vw" value=10 integer name[41,43] value[39,41]
      value[1]: Whitespace[43,44] value=" "
      value[2]: Dimension[44,48] name="vw" value=10 integer name[46,48] value[44,46]
    declarations[2]: Declaration[50,60] name="padding" name[50,57] value[59,60]
      value: Number[59,60] value=0 integer value[59,60]
```

## prints {"mode":"beautify"}: code

```
p {
  margin: 10dvh 10dvw 10dvh;
  margin: 10vw 10vw;
  padding: 0;
}

```

## prints {"mode":"minify"}: code

```
p{margin:10dvh 10dvw;margin:10vw;padding:0}
```

## prints {"mode":"copy"}: code

```
p { margin: 10dvh 10dvw 10dvh; margin: 10vw 10vw; padding: 0; }
```
