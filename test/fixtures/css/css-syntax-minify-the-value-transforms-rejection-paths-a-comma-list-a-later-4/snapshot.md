## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,14] whitespace[14,15] function[15,28|15,27] number[28,30]number comma[30,31] number[31,32]integer comma[32,33] number[33,34]integer comma[34,35] number[35,36]integer right-parenthesis[36,37] semicolon[37,38] ident[38,48] colon[48,49] ident[49,50] whitespace[50,51] function[51,64|51,63] number[64,66]number comma[66,67] number[67,68]integer comma[68,69] number[69,70]integer comma[70,71] number[71,72]integer right-parenthesis[72,73] comma[73,74] ident[74,83] whitespace[83,84] function[84,97|84,96] number[97,99]number comma[99,100] number[100,101]integer comma[101,102] number[102,103]integer comma[103,104] number[104,105]integer right-parenthesis[105,106] right-curly-bracket[106,107] end=107
```

## parses: tree

```
Stylesheet[0,107]
  rules: QualifiedRule[0,107] block[1,107]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,37] name="transition" name[2,12] value[13,37]
      value[0]: Ident[13,14] value="a"
      value[1]: Whitespace[14,15] value=" "
      value[2]: Function[15,37] name="cubic-bezier" name[15,27]
        value[0]: Number[28,30] value=0.1 value[28,30]
        value[1]: Comma[30,31] value=","
        value[2]: Number[31,32] value=0 integer value[31,32]
        value[3]: Comma[32,33] value=","
        value[4]: Number[33,34] value=1 integer value[33,34]
        value[5]: Comma[34,35] value=","
        value[6]: Number[35,36] value=1 integer value[35,36]
    declarations[1]: Declaration[38,106] name="transition" name[38,48] value[49,106]
      value[0]: Ident[49,50] value="a"
      value[1]: Whitespace[50,51] value=" "
      value[2]: Function[51,73] name="cubic-bezier" name[51,63]
        value[0]: Number[64,66] value=0.1 value[64,66]
        value[1]: Comma[66,67] value=","
        value[2]: Number[67,68] value=0 integer value[67,68]
        value[3]: Comma[68,69] value=","
        value[4]: Number[69,70] value=1 integer value[69,70]
        value[5]: Comma[70,71] value=","
        value[6]: Number[71,72] value=1 integer value[71,72]
      value[3]: Comma[73,74] value=","
      value[4]: Ident[74,83] value="-webkit-a"
      value[5]: Whitespace[83,84] value=" "
      value[6]: Function[84,106] name="cubic-bezier" name[84,96]
        value[0]: Number[97,99] value=0.1 value[97,99]
        value[1]: Comma[99,100] value=","
        value[2]: Number[100,101] value=0 integer value[100,101]
        value[3]: Comma[101,102] value=","
        value[4]: Number[102,103] value=1 integer value[102,103]
        value[5]: Comma[103,104] value=","
        value[6]: Number[104,105] value=1 integer value[104,105]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: a cubic-bezier(0.1, 0, 1, 1);
  transition:
    a cubic-bezier(0.1, 0, 1, 1),
    -webkit-a cubic-bezier(0.1, 0, 1, 1);
}

```

## prints {"mode":"minify"}: code

```
a{transition:a cubic-bezier(.1,0,1,1),-webkit-a cubic-bezier(.1,0,1,1)}
```

## prints {"mode":"copy"}: code

```
a{transition:a cubic-bezier(.1,0,1,1);transition:a cubic-bezier(.1,0,1,1),-webkit-a cubic-bezier(.1,0,1,1)}
```
