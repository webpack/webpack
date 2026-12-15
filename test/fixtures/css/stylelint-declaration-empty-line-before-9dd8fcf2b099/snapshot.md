## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,9] colon[9,10] whitespace[10,11] dimension[11,15|11,13|13,15]integer semicolon[15,16] whitespace[16,20] ident[20,26] colon[26,27] whitespace[27,28] dimension[28,31|28,29|29,31]integer semicolon[31,32] whitespace[32,35] comment[35,48|37,46|35,37]/* whitespace[48,52] ident[52,56] colon[56,57] whitespace[57,58] dimension[58,62|58,60|60,62]integer semicolon[62,63] whitespace[63,66] at-keyword[66,74|67,74] whitespace[74,75] string[75,78|76,77] semicolon[78,79] whitespace[79,81] ident[81,85] colon[85,86] whitespace[86,87] dimension[87,91|87,89|89,91]integer semicolon[91,92] whitespace[92,95] delim[95,96] whitespace[96,97] ident[97,98] whitespace[98,99] left-curly-bracket[99,100] whitespace[100,103] ident[103,107] colon[107,108] whitespace[108,109] dimension[109,113|109,111|111,113]integer semicolon[113,114] whitespace[114,116] right-curly-bracket[116,117] whitespace[117,120] ident[120,124] colon[124,125] whitespace[125,126] dimension[126,130|126,128|128,130]integer semicolon[130,131] whitespace[131,134] right-curly-bracket[134,135] end=135
```

## parses: tree

```
Stylesheet[0,135]
  rules: QualifiedRule[0,135] block[2,135]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,15] name="top" name[6,9] value[11,15]
      value: Dimension[11,15] name="px" value=15 integer name[13,15] value[11,13]
    declarations[1]: Declaration[20,31] name="bottom" name[20,26] value[28,31]
      value: Dimension[28,31] name="px" value=5 integer name[29,31] value[28,29]
    declarations[2]: Declaration[52,62] name="prop" name[52,56] value[58,62]
      value: Dimension[58,62] name="px" value=15 integer name[60,62] value[58,60]
    declarations[3]: Declaration[81,91] name="prop" name[81,85] value[87,91]
      value: Dimension[87,91] name="px" value=15 integer name[89,91] value[87,89]
    declarations[4]: Declaration[120,130] name="prop" name[120,124] value[126,130]
      value: Dimension[126,130] name="px" value=15 integer name[128,130] value[126,128]
    rules[0]: AtRule[66,78] name="extends" name[67,74]
      prelude[0]: Whitespace[74,75] value=" "
      prelude[1]: String[75,78] value="x" value[76,77]
    rules[1]: QualifiedRule[95,117] block[99,117]
      prelude[0]: Delim[95,96] value="&"
      prelude[1]: Whitespace[96,97] value=" "
      prelude[2]: Ident[97,98] value="b"
      prelude[3]: Whitespace[98,99] value=" "
      declarations: Declaration[103,113] name="prop" name[103,107] value[109,113]
        value: Dimension[109,113] name="px" value=15 integer name[111,113] value[109,111]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 15px;

  bottom: 5px;
  /* comment */

  prop: 15px;

  @extends "x";
  prop: 15px;
  & b {
    prop: 15px;
  }
  prop: 15px;
}

```

## prints {"mode":"minify"}: code

```
a{top:15px;bottom:5px;@extends "x";& b{prop:15px}prop:15px}
```

## prints {"mode":"copy"}: code

```
a {

 top: 15px; 

 bottom: 5px; 
 /* comment */ 

 prop: 15px;

 @extends 'x';
 prop: 15px; 
 & b {

 prop: 15px;
 } 
 prop: 15px; 
 }
```
