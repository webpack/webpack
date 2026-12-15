## tokenizes: tokens

```
delim[0,1] ident[1,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] ident[14,30] colon[30,31] whitespace[31,32] dimension[32,36|32,34|34,36]integer semicolon[36,37] whitespace[37,38] ident[38,57] colon[57,58] whitespace[58,59] dimension[59,63|59,61|61,63]integer semicolon[63,64] whitespace[64,65] ident[65,84] colon[84,85] whitespace[85,86] ident[86,92] semicolon[92,93] whitespace[93,94] ident[94,120] colon[120,121] whitespace[121,122] function[122,135|122,134] number[135,136]integer comma[136,137] whitespace[137,138] number[138,139]integer comma[139,140] whitespace[140,141] number[141,142]integer comma[142,143] whitespace[143,144] number[144,145]integer right-parenthesis[145,146] semicolon[146,147] whitespace[147,148] right-curly-bracket[148,149] end=149
```

## parses: tree

```
Stylesheet[0,149]
  rules: QualifiedRule[0,149] block[12,149]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,11] value="class-name"
    prelude[2]: Whitespace[11,12] value=" "
    declarations[0]: Declaration[14,36] name="transition-delay" name[14,30] value[32,36]
      value: Dimension[32,36] name="ms" value=25 integer name[34,36] value[32,34]
    declarations[1]: Declaration[38,63] name="transition-duration" name[38,57] value[59,63]
      value: Dimension[59,63] name="ms" value=10 integer name[61,63] value[59,61]
    declarations[2]: Declaration[65,92] name="transition-property" name[65,84] value[86,92]
      value: Ident[86,92] value="margin"
    declarations[3]: Declaration[94,146] name="transition-timing-function" name[94,120] value[122,146]
      value: Function[122,146] name="cubic-bezier" name[122,134]
        value[0]: Number[135,136] value=0 integer value[135,136]
        value[1]: Comma[136,137] value=","
        value[2]: Whitespace[137,138] value=" "
        value[3]: Number[138,139] value=1 integer value[138,139]
        value[4]: Comma[139,140] value=","
        value[5]: Whitespace[140,141] value=" "
        value[6]: Number[141,142] value=1 integer value[141,142]
        value[7]: Comma[142,143] value=","
        value[8]: Whitespace[143,144] value=" "
        value[9]: Number[144,145] value=1 integer value[144,145]
```

## prints {"mode":"beautify"}: code

```
.class-name {
  transition-delay: 25ms;
  transition-duration: 10ms;
  transition-property: margin;
  transition-timing-function: cubic-bezier(0, 1, 1, 1);
}

```

## prints {"mode":"minify"}: code

```
.class-name{transition-delay:25ms;transition-duration:10ms;transition-property:margin;transition-timing-function:cubic-bezier(0,1,1,1)}
```

## prints {"mode":"copy"}: code

```
.class-name { transition-delay: 25ms; transition-duration: 10ms; transition-property: margin; transition-timing-function: cubic-bezier(0, 1, 1, 1); }
```
