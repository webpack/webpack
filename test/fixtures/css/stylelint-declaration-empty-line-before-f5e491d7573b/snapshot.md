## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,8] colon[8,9] whitespace[9,10] dimension[10,14|10,12|12,14]integer semicolon[14,15] whitespace[15,18] ident[18,24] colon[24,25] whitespace[25,26] dimension[26,29|26,27|27,29]integer semicolon[29,30] whitespace[30,33] comment[33,46|35,44|33,35]/* whitespace[46,49] ident[49,53] colon[53,54] whitespace[54,55] dimension[55,59|55,57|57,59]integer semicolon[59,60] whitespace[60,63] at-keyword[63,71|64,71] whitespace[71,72] string[72,75|73,74] semicolon[75,76] whitespace[76,79] ident[79,83] colon[83,84] whitespace[84,85] dimension[85,89|85,87|87,89]integer semicolon[89,90] whitespace[90,93] delim[93,94] whitespace[94,95] ident[95,96] whitespace[96,97] left-curly-bracket[97,98] whitespace[98,100] ident[100,104] colon[104,105] whitespace[105,106] dimension[106,110|106,108|108,110]integer semicolon[110,111] whitespace[111,113] right-curly-bracket[113,114] whitespace[114,118] ident[118,122] colon[122,123] whitespace[123,124] dimension[124,128|124,126|126,128]integer semicolon[128,129] whitespace[129,132] right-curly-bracket[132,133] end=133
```

## parses: tree

```
Stylesheet[0,133]
  rules: QualifiedRule[0,133] block[2,133]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,14] name="top" name[5,8] value[10,14]
      value: Dimension[10,14] name="px" value=15 integer name[12,14] value[10,12]
    declarations[1]: Declaration[18,29] name="bottom" name[18,24] value[26,29]
      value: Dimension[26,29] name="px" value=5 integer name[27,29] value[26,27]
    declarations[2]: Declaration[49,59] name="prop" name[49,53] value[55,59]
      value: Dimension[55,59] name="px" value=15 integer name[57,59] value[55,57]
    declarations[3]: Declaration[79,89] name="prop" name[79,83] value[85,89]
      value: Dimension[85,89] name="px" value=15 integer name[87,89] value[85,87]
    declarations[4]: Declaration[118,128] name="prop" name[118,122] value[124,128]
      value: Dimension[124,128] name="px" value=15 integer name[126,128] value[124,126]
    rules[0]: AtRule[63,75] name="extends" name[64,71]
      prelude[0]: Whitespace[71,72] value=" "
      prelude[1]: String[72,75] value="x" value[73,74]
    rules[1]: QualifiedRule[93,114] block[97,114]
      prelude[0]: Delim[93,94] value="&"
      prelude[1]: Whitespace[94,95] value=" "
      prelude[2]: Ident[95,96] value="b"
      prelude[3]: Whitespace[96,97] value=" "
      declarations: Declaration[100,110] name="prop" name[100,104] value[106,110]
        value: Dimension[106,110] name="px" value=15 integer name[108,110] value[106,108]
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
