## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,30] colon[30,31] whitespace[31,32] function[32,39|32,38] number[39,40]integer whitespace[40,41] percentage[41,43|41,42]integer comma[43,44] whitespace[44,45] number[45,50]number whitespace[50,51] percentage[51,56|51,55]number comma[56,57] whitespace[57,58] number[58,63]number whitespace[63,64] percentage[64,69|64,68]number comma[69,70] whitespace[70,71] number[71,76]number whitespace[76,77] percentage[77,82|77,81]number comma[82,83] whitespace[83,84] number[84,85]integer whitespace[85,86] percentage[86,90|86,89]integer right-parenthesis[90,91] whitespace[91,92] right-curly-bracket[92,93] end=93
```

## parses: tree

```
Stylesheet[0,93]
  rules: QualifiedRule[0,93] block[2,93]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,92] name="transition-timing-function" name[4,30] value[32,91]
      value: Function[32,91] name="linear" name[32,38]
        value[0]: Number[39,40] value=0 integer value[39,40]
        value[1]: Whitespace[40,41] value=" "
        value[2]: Percentage[41,43] value=0 integer value[41,42]
        value[3]: Comma[43,44] value=","
        value[4]: Whitespace[44,45] value=" "
        value[5]: Number[45,50] value=0.999 value[45,50]
        value[6]: Whitespace[50,51] value=" "
        value[7]: Percentage[51,56] value=44.8 value[51,55]
        value[8]: Comma[56,57] value=","
        value[9]: Whitespace[57,58] value=" "
        value[10]: Number[58,63] value=0.866 value[58,63]
        value[11]: Whitespace[63,64] value=" "
        value[12]: Percentage[64,69] value=58.4 value[64,68]
        value[13]: Comma[69,70] value=","
        value[14]: Whitespace[70,71] value=" "
        value[15]: Number[71,76] value=0.998 value[71,76]
        value[16]: Whitespace[76,77] value=" "
        value[17]: Percentage[77,82] value=77.2 value[77,81]
        value[18]: Comma[82,83] value=","
        value[19]: Whitespace[83,84] value=" "
        value[20]: Number[84,85] value=1 integer value[84,85]
        value[21]: Whitespace[85,86] value=" "
        value[22]: Percentage[86,90] value=100 integer value[86,89]
```

## prints {"mode":"beautify"}: code

```
a {
  transition-timing-function: linear(
    0 0%,
    0.999 44.8%,
    0.866 58.4%,
    0.998 77.2%,
    1 100%
  );
}

```

## prints {"mode":"minify"}: code

```
a{transition-timing-function:linear(0 0%,.999 44.8%,.866 58.4%,.998 77.2%,1 100%)}
```

## prints {"mode":"copy"}: code

```
a { transition-timing-function: linear(0 0%, 0.999 44.8%, 0.866 58.4%, 0.998 77.2%, 1 100%) }
```
