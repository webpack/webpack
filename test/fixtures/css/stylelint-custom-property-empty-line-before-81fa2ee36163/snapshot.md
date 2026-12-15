## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,19] colon[19,20] whitespace[20,21] ident[21,26] semicolon[26,27] whitespace[27,31] ident[31,45] colon[45,46] whitespace[46,47] ident[47,52] semicolon[52,53] whitespace[53,56] comment[56,69|58,67|56,58]/* whitespace[69,73] ident[73,87] colon[87,88] whitespace[88,89] ident[89,94] semicolon[94,95] whitespace[95,98] at-keyword[98,106|99,106] whitespace[106,107] string[107,110|108,109] semicolon[110,111] whitespace[111,113] ident[113,127] colon[127,128] whitespace[128,129] ident[129,134] semicolon[134,135] whitespace[135,138] delim[138,139] whitespace[139,140] ident[140,141] whitespace[141,142] left-curly-bracket[142,143] whitespace[143,145] ident[145,149] colon[149,150] whitespace[150,151] ident[151,156] semicolon[156,157] whitespace[157,159] right-curly-bracket[159,160] whitespace[160,163] ident[163,177] colon[177,178] whitespace[178,179] ident[179,184] semicolon[184,185] whitespace[185,188] right-curly-bracket[188,189] end=189
```

## parses: tree

```
Stylesheet[0,189]
  rules: QualifiedRule[0,189] block[2,189]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,26] name="--custom-prop" name[6,19] value[21,26]
      value: Ident[21,26] value="value"
    declarations[1]: Declaration[31,52] name="--custom-prop2" name[31,45] value[47,52]
      value: Ident[47,52] value="value"
    declarations[2]: Declaration[73,94] name="--custom-prop3" name[73,87] value[89,94]
      value: Ident[89,94] value="value"
    declarations[3]: Declaration[113,134] name="--custom-prop4" name[113,127] value[129,134]
      value: Ident[129,134] value="value"
    declarations[4]: Declaration[163,184] name="--custom-prop5" name[163,177] value[179,184]
      value: Ident[179,184] value="value"
    rules[0]: AtRule[98,110] name="extends" name[99,106]
      prelude[0]: Whitespace[106,107] value=" "
      prelude[1]: String[107,110] value="x" value[108,109]
    rules[1]: QualifiedRule[138,160] block[142,160]
      prelude[0]: Delim[138,139] value="&"
      prelude[1]: Whitespace[139,140] value=" "
      prelude[2]: Ident[140,141] value="b"
      prelude[3]: Whitespace[141,142] value=" "
      declarations: Declaration[145,156] name="prop" name[145,149] value[151,156]
        value: Ident[151,156] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  --custom-prop: value;

  --custom-prop2: value;
  /* comment */

  --custom-prop3: value;

  @extends "x";
  --custom-prop4: value;
  & b {
    prop: value;
  }
  --custom-prop5: value;
}

```

## prints {"mode":"minify"}: code

```
a{--custom-prop:value;--custom-prop2:value;--custom-prop3:value;@extends "x";--custom-prop4:value;& b{prop:value}--custom-prop5:value}
```

## prints {"mode":"copy"}: code

```
a {

 --custom-prop: value; 

 --custom-prop2: value; 
 /* comment */ 

 --custom-prop3: value;

 @extends 'x';
 --custom-prop4: value; 
 & b {
 prop: value;
 } 
 --custom-prop5: value; 
 }
```
