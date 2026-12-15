## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,26] colon[26,27] whitespace[27,28] dimension[28,31|28,29|29,31]integer semicolon[31,32] whitespace[32,33] ident[33,56] colon[56,57] whitespace[57,58] dimension[58,61|58,59|59,61]integer semicolon[61,62] whitespace[62,63] ident[63,89] colon[89,90] whitespace[90,91] dimension[91,94|91,92|92,94]integer semicolon[94,95] whitespace[95,96] ident[96,121] colon[121,122] whitespace[122,123] dimension[123,126|123,124|124,126]integer semicolon[126,127] whitespace[127,128] right-curly-bracket[128,129] end=129
```

## parses: tree

```
Stylesheet[0,129]
  rules: QualifiedRule[0,129] block[2,129]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,31] name="border-top-left-radius" name[4,26] value[28,31]
      value: Dimension[28,31] name="em" value=1 integer name[29,31] value[28,29]
    declarations[1]: Declaration[33,61] name="border-top-right-radius" name[33,56] value[58,61]
      value: Dimension[58,61] name="em" value=2 integer name[59,61] value[58,59]
    declarations[2]: Declaration[63,94] name="border-bottom-right-radius" name[63,89] value[91,94]
      value: Dimension[91,94] name="em" value=3 integer name[92,94] value[91,92]
    declarations[3]: Declaration[96,126] name="border-bottom-left-radius" name[96,121] value[123,126]
      value: Dimension[123,126] name="em" value=4 integer name[124,126] value[123,124]
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-left-radius: 1em;
  border-top-right-radius: 2em;
  border-bottom-right-radius: 3em;
  border-bottom-left-radius: 4em;
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:1em 2em 3em 4em}
```

## prints {"mode":"copy"}: code

```
a { border-top-left-radius: 1em; border-top-right-radius: 2em; border-bottom-right-radius: 3em; border-bottom-left-radius: 4em; }
```
