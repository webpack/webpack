## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] dimension[22,27|22,25|25,27]integer comma[27,28] whitespace[28,29] dimension[29,31|29,30|30,31]integer comma[31,32] whitespace[32,33] dimension[33,37|33,36|36,37]number semicolon[37,38] whitespace[38,39] ident[39,58] colon[58,59] whitespace[59,60] dimension[60,65|60,63|63,65]integer comma[65,66] whitespace[66,67] dimension[67,71|67,70|70,71]number semicolon[71,72] whitespace[72,73] ident[73,99] colon[99,100] whitespace[100,101] ident[101,112] semicolon[112,113] whitespace[113,114] ident[114,133] colon[133,134] whitespace[134,135] ident[135,144] comma[144,145] whitespace[145,146] ident[146,156] comma[156,157] whitespace[157,158] ident[158,165] semicolon[165,166] whitespace[166,167] right-curly-bracket[167,168] end=168
```

## parses: tree

```
Stylesheet[0,168]
  rules: QualifiedRule[0,168] block[2,168]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,37] name="transition-delay" name[4,20] value[22,37]
      value[0]: Dimension[22,27] name="ms" value=500 integer name[25,27] value[22,25]
      value[1]: Comma[27,28] value=","
      value[2]: Whitespace[28,29] value=" "
      value[3]: Dimension[29,31] name="s" value=1 integer name[30,31] value[29,30]
      value[4]: Comma[31,32] value=","
      value[5]: Whitespace[32,33] value=" "
      value[6]: Dimension[33,37] name="s" value=1.5 name[36,37] value[33,36]
    declarations[1]: Declaration[39,71] name="transition-duration" name[39,58] value[60,71]
      value[0]: Dimension[60,65] name="ms" value=250 integer name[63,65] value[60,63]
      value[1]: Comma[65,66] value=","
      value[2]: Whitespace[66,67] value=" "
      value[3]: Dimension[67,71] name="s" value=0.5 name[70,71] value[67,70]
    declarations[2]: Declaration[73,112] name="transition-timing-function" name[73,99] value[101,112]
      value: Ident[101,112] value="ease-in-out"
    declarations[3]: Declaration[114,165] name="transition-property" name[114,133] value[135,165]
      value[0]: Ident[135,144] value="transform"
      value[1]: Comma[144,145] value=","
      value[2]: Whitespace[145,146] value=" "
      value[3]: Ident[146,156] value="visibility"
      value[4]: Comma[156,157] value=","
      value[5]: Whitespace[157,158] value=" "
      value[6]: Ident[158,165] value="padding"
```

## prints {"mode":"beautify"}: code

```
a {
  transition-delay: 500ms, 1s, 1.5s;
  transition-duration: 250ms, 0.5s;
  transition-timing-function: ease-in-out;
  transition-property: transform, visibility, padding;
}

```

## prints {"mode":"minify"}: code

```
a{transition-delay:.5s,1s,1.5s;transition-duration:.25s,.5s;transition-timing-function:ease-in-out;transition-property:transform,visibility,padding}
```

## prints {"mode":"copy"}: code

```
a { transition-delay: 500ms, 1s, 1.5s; transition-duration: 250ms, 0.5s; transition-timing-function: ease-in-out; transition-property: transform, visibility, padding; }
```
