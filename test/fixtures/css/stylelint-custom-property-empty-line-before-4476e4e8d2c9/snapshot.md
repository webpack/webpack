## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,18] colon[18,19] whitespace[19,20] ident[20,25] semicolon[25,26] whitespace[26,29] ident[29,43] colon[43,44] whitespace[44,45] ident[45,50] semicolon[50,51] whitespace[51,54] comment[54,67|56,65|54,56]/* whitespace[67,70] ident[70,84] colon[84,85] whitespace[85,86] ident[86,91] semicolon[91,92] whitespace[92,95] at-keyword[95,103|96,103] whitespace[103,104] string[104,107|105,106] semicolon[107,108] whitespace[108,111] ident[111,125] colon[125,126] whitespace[126,127] ident[127,132] semicolon[132,133] whitespace[133,136] delim[136,137] whitespace[137,138] ident[138,139] whitespace[139,140] left-curly-bracket[140,141] whitespace[141,143] ident[143,147] colon[147,148] whitespace[148,149] ident[149,154] semicolon[154,155] whitespace[155,157] right-curly-bracket[157,158] whitespace[158,162] ident[162,176] colon[176,177] whitespace[177,178] ident[178,183] semicolon[183,184] whitespace[184,187] right-curly-bracket[187,188] end=188
```

## parses: tree

```
Stylesheet[0,188]
  rules: QualifiedRule[0,188] block[2,188]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,25] name="--custom-prop" name[5,18] value[20,25]
      value: Ident[20,25] value="value"
    declarations[1]: Declaration[29,50] name="--custom-prop2" name[29,43] value[45,50]
      value: Ident[45,50] value="value"
    declarations[2]: Declaration[70,91] name="--custom-prop3" name[70,84] value[86,91]
      value: Ident[86,91] value="value"
    declarations[3]: Declaration[111,132] name="--custom-prop4" name[111,125] value[127,132]
      value: Ident[127,132] value="value"
    declarations[4]: Declaration[162,183] name="--custom-prop5" name[162,176] value[178,183]
      value: Ident[178,183] value="value"
    rules[0]: AtRule[95,107] name="extends" name[96,103]
      prelude[0]: Whitespace[103,104] value=" "
      prelude[1]: String[104,107] value="x" value[105,106]
    rules[1]: QualifiedRule[136,158] block[140,158]
      prelude[0]: Delim[136,137] value="&"
      prelude[1]: Whitespace[137,138] value=" "
      prelude[2]: Ident[138,139] value="b"
      prelude[3]: Whitespace[139,140] value=" "
      declarations: Declaration[143,154] name="prop" name[143,147] value[149,154]
        value: Ident[149,154] value="value"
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
