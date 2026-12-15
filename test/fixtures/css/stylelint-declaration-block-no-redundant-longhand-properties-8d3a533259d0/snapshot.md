## tokenizes: tokens

```
delim[0,1] ident[1,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] ident[14,30] colon[30,31] whitespace[31,32] dimension[32,36|32,34|34,36]integer comma[36,37] whitespace[37,38] dimension[38,42|38,40|40,42]integer semicolon[42,43] whitespace[43,44] ident[44,63] colon[63,64] whitespace[64,65] dimension[65,69|65,67|67,69]integer comma[69,70] whitespace[70,71] dimension[71,75|71,73|73,75]integer semicolon[75,76] whitespace[76,77] ident[77,96] colon[96,97] whitespace[97,98] ident[98,104] comma[104,105] whitespace[105,106] ident[106,113] semicolon[113,114] whitespace[114,115] ident[115,141] colon[141,142] whitespace[142,143] function[143,156|143,155] number[156,157]integer comma[157,158] whitespace[158,159] number[159,160]integer comma[160,161] whitespace[161,162] number[162,163]integer comma[163,164] whitespace[164,165] number[165,166]integer right-parenthesis[166,167] comma[167,168] whitespace[168,169] function[169,182|169,181] number[182,183]integer comma[183,184] whitespace[184,185] number[185,186]integer comma[186,187] whitespace[187,188] number[188,189]integer comma[189,190] whitespace[190,191] number[191,192]integer right-parenthesis[192,193] semicolon[193,194] whitespace[194,195] right-curly-bracket[195,196] end=196
```

## parses: tree

```
Stylesheet[0,196]
  rules: QualifiedRule[0,196] block[12,196]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,11] value="class-name"
    prelude[2]: Whitespace[11,12] value=" "
    declarations[0]: Declaration[14,42] name="transition-delay" name[14,30] value[32,42]
      value[0]: Dimension[32,36] name="ms" value=25 integer name[34,36] value[32,34]
      value[1]: Comma[36,37] value=","
      value[2]: Whitespace[37,38] value=" "
      value[3]: Dimension[38,42] name="ms" value=50 integer name[40,42] value[38,40]
    declarations[1]: Declaration[44,75] name="transition-duration" name[44,63] value[65,75]
      value[0]: Dimension[65,69] name="ms" value=10 integer name[67,69] value[65,67]
      value[1]: Comma[69,70] value=","
      value[2]: Whitespace[70,71] value=" "
      value[3]: Dimension[71,75] name="ms" value=20 integer name[73,75] value[71,73]
    declarations[2]: Declaration[77,113] name="transition-property" name[77,96] value[98,113]
      value[0]: Ident[98,104] value="margin"
      value[1]: Comma[104,105] value=","
      value[2]: Whitespace[105,106] value=" "
      value[3]: Ident[106,113] value="padding"
    declarations[3]: Declaration[115,193] name="transition-timing-function" name[115,141] value[143,193]
      value[0]: Function[143,167] name="cubic-bezier" name[143,155]
        value[0]: Number[156,157] value=0 integer value[156,157]
        value[1]: Comma[157,158] value=","
        value[2]: Whitespace[158,159] value=" "
        value[3]: Number[159,160] value=1 integer value[159,160]
        value[4]: Comma[160,161] value=","
        value[5]: Whitespace[161,162] value=" "
        value[6]: Number[162,163] value=1 integer value[162,163]
        value[7]: Comma[163,164] value=","
        value[8]: Whitespace[164,165] value=" "
        value[9]: Number[165,166] value=1 integer value[165,166]
      value[1]: Comma[167,168] value=","
      value[2]: Whitespace[168,169] value=" "
      value[3]: Function[169,193] name="cubic-bezier" name[169,181]
        value[0]: Number[182,183] value=1 integer value[182,183]
        value[1]: Comma[183,184] value=","
        value[2]: Whitespace[184,185] value=" "
        value[3]: Number[185,186] value=0 integer value[185,186]
        value[4]: Comma[186,187] value=","
        value[5]: Whitespace[187,188] value=" "
        value[6]: Number[188,189] value=0 integer value[188,189]
        value[7]: Comma[189,190] value=","
        value[8]: Whitespace[190,191] value=" "
        value[9]: Number[191,192] value=1 integer value[191,192]
```

## prints {"mode":"beautify"}: code

```
.class-name {
  transition-delay: 25ms, 50ms;
  transition-duration: 10ms, 20ms;
  transition-property: margin, padding;
  transition-timing-function:
    cubic-bezier(0, 1, 1, 1), cubic-bezier(1, 0, 0, 1);
}

```

## prints {"mode":"minify"}: code

```
.class-name{transition-delay:25ms,50ms;transition-duration:10ms,20ms;transition-property:margin,padding;transition-timing-function:cubic-bezier(0,1,1,1),cubic-bezier(1,0,0,1)}
```

## prints {"mode":"copy"}: code

```
.class-name { transition-delay: 25ms, 50ms; transition-duration: 10ms, 20ms; transition-property: margin, padding; transition-timing-function: cubic-bezier(0, 1, 1, 1), cubic-bezier(1, 0, 0, 1); }
```
