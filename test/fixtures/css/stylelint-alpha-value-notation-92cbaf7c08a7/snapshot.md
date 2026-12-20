## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] number[16,17]integer comma[17,18] whitespace[18,19] number[19,20]integer comma[20,21] whitespace[21,22] number[22,23]integer comma[23,24] whitespace[24,25] percentage[25,28|25,27]integer right-parenthesis[28,29] semicolon[29,30] whitespace[30,31] ident[31,47] colon[47,48] whitespace[48,49] function[49,54|49,53] number[54,55]integer comma[55,56] whitespace[56,57] number[57,58]integer comma[58,59] whitespace[59,60] number[60,61]integer comma[61,62] whitespace[62,63] percentage[63,66|63,65]integer right-parenthesis[66,67] semicolon[67,68] whitespace[68,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules: QualifiedRule[0,70] block[2,70]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,29] name="color" name[4,9] value[11,29]
      value: Function[11,29] name="rgba" name[11,15]
        value[0]: Number[16,17] value=0 integer value[16,17]
        value[1]: Comma[17,18] value=","
        value[2]: Whitespace[18,19] value=" "
        value[3]: Number[19,20] value=0 integer value[19,20]
        value[4]: Comma[20,21] value=","
        value[5]: Whitespace[21,22] value=" "
        value[6]: Number[22,23] value=0 integer value[22,23]
        value[7]: Comma[23,24] value=","
        value[8]: Whitespace[24,25] value=" "
        value[9]: Percentage[25,28] value=50 integer value[25,27]
    declarations[1]: Declaration[31,67] name="background-color" name[31,47] value[49,67]
      value: Function[49,67] name="rgba" name[49,53]
        value[0]: Number[54,55] value=0 integer value[54,55]
        value[1]: Comma[55,56] value=","
        value[2]: Whitespace[56,57] value=" "
        value[3]: Number[57,58] value=0 integer value[57,58]
        value[4]: Comma[58,59] value=","
        value[5]: Whitespace[59,60] value=" "
        value[6]: Number[60,61] value=0 integer value[60,61]
        value[7]: Comma[61,62] value=","
        value[8]: Whitespace[62,63] value=" "
        value[9]: Percentage[63,66] value=70 integer value[63,65]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgba(0, 0, 0, 50%);
  background-color: rgba(0, 0, 0, 70%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#00000080;background-color:#000000b3}
```

## prints {"mode":"copy"}: code

```
a { color: rgba(0, 0, 0, 50%); background-color: rgba(0, 0, 0, 70%); }
```
