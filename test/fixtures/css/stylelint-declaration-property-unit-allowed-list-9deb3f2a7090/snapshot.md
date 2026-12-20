## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] dimension[15,18|15,16|16,18]integer whitespace[18,19] function[19,32|19,31] number[32,35]number comma[35,36] number[36,39]number comma[39,40] number[40,43]number comma[43,44] number[44,47]number right-parenthesis[47,48] whitespace[48,49] dimension[49,52|49,50|50,52]integer whitespace[52,53] ident[53,61] whitespace[61,62] ident[62,71] whitespace[71,72] ident[72,76] whitespace[76,77] ident[77,84] whitespace[84,85] ident[85,92] semicolon[92,93] whitespace[93,94] right-curly-bracket[94,95] end=95
```

## parses: tree

```
Stylesheet[0,95]
  rules: QualifiedRule[0,95] block[2,95]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,92] name="animation" name[4,13] value[15,92]
      value[0]: Dimension[15,18] name="ms" value=3 integer name[16,18] value[15,16]
      value[1]: Whitespace[18,19] value=" "
      value[2]: Function[19,48] name="cubic-bezier" name[19,31]
        value[0]: Number[32,35] value=0.17 value[32,35]
        value[1]: Comma[35,36] value=","
        value[2]: Number[36,39] value=0.67 value[36,39]
        value[3]: Comma[39,40] value=","
        value[4]: Number[40,43] value=0.83 value[40,43]
        value[5]: Comma[43,44] value=","
        value[6]: Number[44,47] value=0.67 value[44,47]
      value[3]: Whitespace[48,49] value=" "
      value[4]: Dimension[49,52] name="ms" value=1 integer name[50,52] value[49,50]
      value[5]: Whitespace[52,53] value=" "
      value[6]: Ident[53,61] value="infinite"
      value[7]: Whitespace[61,62] value=" "
      value[8]: Ident[62,71] value="alternate"
      value[9]: Whitespace[71,72] value=" "
      value[10]: Ident[72,76] value="none"
      value[11]: Whitespace[76,77] value=" "
      value[12]: Ident[77,84] value="running"
      value[13]: Whitespace[84,85] value=" "
      value[14]: Ident[85,92] value="slidein"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: 3ms cubic-bezier(0.17, 0.67, 0.83, 0.67) 1ms infinite alternate
    none running slidein;
}

```

## prints {"mode":"minify"}: code

```
a{animation:3ms cubic-bezier(.17,.67,.83,.67)1ms infinite alternate none slidein}
```

## prints {"mode":"copy"}: code

```
a { animation: 3ms cubic-bezier(.17,.67,.83,.67) 1ms infinite alternate none running slidein; }
```
