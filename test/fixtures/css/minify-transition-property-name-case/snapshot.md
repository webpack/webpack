## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,25] comma[25,26] whitespace[26,27] ident[27,34] comma[34,35] whitespace[35,36] ident[36,42] comma[42,43] whitespace[43,44] ident[44,47] right-curly-bracket[47,48] whitespace[48,49] ident[49,50] left-curly-bracket[50,51] ident[51,61] colon[61,62] ident[62,68] whitespace[68,69] dimension[69,71|69,70|70,71]integer whitespace[71,72] ident[72,79] comma[79,80] whitespace[80,81] ident[81,86] whitespace[86,87] dimension[87,89|87,88|88,89]integer whitespace[89,90] ident[90,104] right-curly-bracket[104,105] whitespace[105,106] ident[106,107] left-curly-bracket[107,108] ident[108,127] colon[127,128] ident[128,132] right-curly-bracket[132,133] whitespace[133,134] ident[134,135] left-curly-bracket[135,136] ident[136,146] colon[146,147] ident[147,150] whitespace[150,151] dimension[151,153|151,152|152,153]integer right-curly-bracket[153,154] whitespace[154,155] end=155
```

## parses: tree

```
Stylesheet[0,155]
  rules[0]: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,47] name="transition-property" name[2,21] value[22,47]
      value[0]: Ident[22,25] value="ALL"
      value[1]: Comma[25,26] value=","
      value[2]: Whitespace[26,27] value=" "
      value[3]: Ident[27,34] value="INVALID"
      value[4]: Comma[34,35] value=","
      value[5]: Whitespace[35,36] value=" "
      value[6]: Ident[36,42] value="SYNTAX"
      value[7]: Comma[42,43] value=","
      value[8]: Whitespace[43,44] value=" "
      value[9]: Ident[44,47] value="SRC"
  rules[1]: QualifiedRule[49,105] block[50,105]
    prelude: Ident[49,50] value="b"
    declarations: Declaration[51,104] name="transition" name[51,61] value[62,104]
      value[0]: Ident[62,68] value="FooBar"
      value[1]: Whitespace[68,69] value=" "
      value[2]: Dimension[69,71] name="S" value=1 integer name[70,71] value[69,70]
      value[3]: Whitespace[71,72] value=" "
      value[4]: Ident[72,79] value="EASE-IN"
      value[5]: Comma[79,80] value=","
      value[6]: Whitespace[80,81] value=" "
      value[7]: Ident[81,86] value="COLOR"
      value[8]: Whitespace[86,87] value=" "
      value[9]: Dimension[87,89] name="s" value=2 integer name[88,89] value[87,88]
      value[10]: Whitespace[89,90] value=" "
      value[11]: Ident[90,104] value="ALLOW-DISCRETE"
  rules[2]: QualifiedRule[106,133] block[107,133]
    prelude: Ident[106,107] value="c"
    declarations: Declaration[108,132] name="transition-property" name[108,127] value[128,132]
      value: Ident[128,132] value="NONE"
  rules[3]: QualifiedRule[134,154] block[135,154]
    prelude: Ident[134,135] value="d"
    declarations: Declaration[136,153] name="transition" name[136,146] value[147,153]
      value[0]: Ident[147,150] value="ALL"
      value[1]: Whitespace[150,151] value=" "
      value[2]: Dimension[151,153] name="s" value=1 integer name[152,153] value[151,152]
```

## prints {"mode":"beautify"}: code

```
a {
  transition-property: all, INVALID, SYNTAX, SRC;
}
b {
  transition:
    FooBar 1s ease-in,
    COLOR 2s allow-discrete;
}
c {
  transition-property: none;
}
d {
  transition: all 1s;
}

```

## prints {"mode":"minify"}: code

```
a{transition-property:all,INVALID,SYNTAX,SRC}b{transition:FooBar 1s ease-in,COLOR 2s allow-discrete}c{transition-property:none}d{transition:1s}
```

## prints {"mode":"copy"}: code

```
a{transition-property:ALL, INVALID, SYNTAX, SRC}
b{transition:FooBar 1S EASE-IN, COLOR 2s ALLOW-DISCRETE}
c{transition-property:NONE}
d{transition:ALL 1s}

```
