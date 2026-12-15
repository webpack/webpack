## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,15] colon[15,16] whitespace[16,17] dimension[17,25|17,22|22,25]number whitespace[25,26] dimension[26,30|26,27|27,30]integer whitespace[30,31] dimension[31,35|31,32|32,35]integer whitespace[35,36] function[36,41|36,40] number[41,42]integer comma[42,43] whitespace[43,44] number[44,45]integer comma[45,46] whitespace[46,47] number[47,48]integer comma[48,49] whitespace[49,50] number[50,51]integer right-parenthesis[51,52] comma[52,53] whitespace[53,54] comment[54,67|56,65|54,56]/* whitespace[67,70] ident[70,75] whitespace[75,76] dimension[76,84|76,81|81,84]number whitespace[84,85] dimension[85,89|85,86|86,89]integer whitespace[89,90] dimension[90,94|90,91|91,94]integer whitespace[94,95] function[95,100|95,99] number[100,101]integer comma[101,102] whitespace[102,103] number[103,104]integer comma[104,105] whitespace[105,106] number[106,107]integer comma[107,108] whitespace[108,109] number[109,110]integer right-parenthesis[110,111] semicolon[111,112] whitespace[112,113] comment[113,126|115,124|113,115]/* whitespace[126,127] right-curly-bracket[127,128] end=128
```

## parses: tree

```
Stylesheet[0,128]
  rules: QualifiedRule[0,128] block[2,128]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,111] name="box-shadow" name[5,15] value[17,111]
      value[0]: Dimension[17,25] name="rem" value=-0.25 name[22,25] value[17,22]
      value[1]: Whitespace[25,26] value=" "
      value[2]: Dimension[26,30] name="rem" value=0 integer name[27,30] value[26,27]
      value[3]: Whitespace[30,31] value=" "
      value[4]: Dimension[31,35] name="rem" value=0 integer name[32,35] value[31,32]
      value[5]: Whitespace[35,36] value=" "
      value[6]: Function[36,52] name="rgba" name[36,40]
        value[0]: Number[41,42] value=0 integer value[41,42]
        value[1]: Comma[42,43] value=","
        value[2]: Whitespace[43,44] value=" "
        value[3]: Number[44,45] value=0 integer value[44,45]
        value[4]: Comma[45,46] value=","
        value[5]: Whitespace[46,47] value=" "
        value[6]: Number[47,48] value=0 integer value[47,48]
        value[7]: Comma[48,49] value=","
        value[8]: Whitespace[49,50] value=" "
        value[9]: Number[50,51] value=0 integer value[50,51]
      value[7]: Comma[52,53] value=","
      value[8]: Whitespace[53,54] value=" "
      value[9]: Whitespace[67,70] value="\n\t\t"
      value[10]: Ident[70,75] value="inset"
      value[11]: Whitespace[75,76] value=" "
      value[12]: Dimension[76,84] name="rem" value=-0.25 name[81,84] value[76,81]
      value[13]: Whitespace[84,85] value=" "
      value[14]: Dimension[85,89] name="rem" value=0 integer name[86,89] value[85,86]
      value[15]: Whitespace[89,90] value=" "
      value[16]: Dimension[90,94] name="rem" value=0 integer name[91,94] value[90,91]
      value[17]: Whitespace[94,95] value=" "
      value[18]: Function[95,111] name="rgba" name[95,99]
        value[0]: Number[100,101] value=0 integer value[100,101]
        value[1]: Comma[101,102] value=","
        value[2]: Whitespace[102,103] value=" "
        value[3]: Number[103,104] value=0 integer value[103,104]
        value[4]: Comma[104,105] value=","
        value[5]: Whitespace[105,106] value=" "
        value[6]: Number[106,107] value=0 integer value[106,107]
        value[7]: Comma[107,108] value=","
        value[8]: Whitespace[108,109] value=" "
        value[9]: Number[109,110] value=0 integer value[109,110]
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow:
    -0.25rem 0rem 0rem rgba(0, 0, 0, 0),
    /* comment */ inset -0.25rem 0rem 0rem rgba(0, 0, 0, 0); /* comment */
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:-.25rem 0#0000,inset -.25rem 0#0000}
```

## prints {"mode":"copy"}: code

```
a {
	box-shadow: -0.25rem 0rem 0rem rgba(0, 0, 0, 0), /* comment */
		inset -0.25rem 0rem 0rem rgba(0, 0, 0, 0); /* comment */
}
```
