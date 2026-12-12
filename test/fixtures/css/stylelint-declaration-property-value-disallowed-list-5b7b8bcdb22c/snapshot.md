## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,22|15,21] number[22,25]number comma[25,26] whitespace[26,27] number[27,30]number comma[30,31] whitespace[31,32] number[32,35]number comma[35,36] whitespace[36,37] number[37,40]number comma[40,41] whitespace[41,42] number[42,45]number comma[45,46] whitespace[46,47] number[47,50]number right-parenthesis[50,51] whitespace[51,52] function[52,62|52,61] dimension[62,66|62,64|64,66]integer comma[66,67] whitespace[67,68] percentage[68,71|68,70]integer right-parenthesis[71,72] semicolon[72,73] whitespace[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: QualifiedRule[0,75] block[2,75]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,72] name="transform" name[4,13] value[15,72]
      value[0]: Function[15,51] name="matrix" name[15,21]
        value[0]: Number[22,25] value=1 value[22,25]
        value[1]: Comma[25,26] value=","
        value[2]: Whitespace[26,27] value=" "
        value[3]: Number[27,30] value=2 value[27,30]
        value[4]: Comma[30,31] value=","
        value[5]: Whitespace[31,32] value=" "
        value[6]: Number[32,35] value=3 value[32,35]
        value[7]: Comma[35,36] value=","
        value[8]: Whitespace[36,37] value=" "
        value[9]: Number[37,40] value=4 value[37,40]
        value[10]: Comma[40,41] value=","
        value[11]: Whitespace[41,42] value=" "
        value[12]: Number[42,45] value=5 value[42,45]
        value[13]: Comma[45,46] value=","
        value[14]: Whitespace[46,47] value=" "
        value[15]: Number[47,50] value=6 value[47,50]
      value[1]: Whitespace[51,52] value=" "
      value[2]: Function[52,72] name="translate" name[52,61]
        value[0]: Dimension[62,66] name="px" value=12 integer name[64,66] value[62,64]
        value[1]: Comma[66,67] value=","
        value[2]: Whitespace[67,68] value=" "
        value[3]: Percentage[68,71] value=50 integer value[68,70]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: matrix(1.0, 2.0, 3.0, 4.0, 5.0, 6.0) translate(12px, 50%);
}
```

## prints {"mode":"minify"}: code

```
a{transform:matrix(1,2,3,4,5,6)translate(12px,50%)}
```

## prints {"mode":"copy"}: code

```
a { transform: matrix(1.0, 2.0, 3.0, 4.0, 5.0, 6.0) translate(12px, 50%); }
```
