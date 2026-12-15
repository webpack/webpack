## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,18] colon[18,19] whitespace[19,20] ident[20,25] semicolon[25,26] whitespace[26,29] ident[29,43] colon[43,44] whitespace[44,45] ident[45,50] semicolon[50,51] whitespace[51,55] comment[55,68|57,66|55,57]/* whitespace[68,71] ident[71,85] colon[85,86] whitespace[86,87] ident[87,92] semicolon[92,93] whitespace[93,97] at-keyword[97,105|98,105] whitespace[105,106] string[106,109|107,108] semicolon[109,110] whitespace[110,113] ident[113,127] colon[127,128] whitespace[128,129] ident[129,134] semicolon[134,135] whitespace[135,139] delim[139,140] whitespace[140,141] ident[141,142] whitespace[142,143] left-curly-bracket[143,144] whitespace[144,146] ident[146,150] colon[150,151] whitespace[151,152] ident[152,157] semicolon[157,158] whitespace[158,161] right-curly-bracket[161,162] whitespace[162,165] ident[165,179] colon[179,180] whitespace[180,181] ident[181,186] semicolon[186,187] whitespace[187,189] right-curly-bracket[189,190] end=190
```

## parses: tree

```
Stylesheet[0,190]
  rules: QualifiedRule[0,190] block[2,190]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,25] name="--custom-prop" name[5,18] value[20,25]
      value: Ident[20,25] value="value"
    declarations[1]: Declaration[29,50] name="--custom-prop2" name[29,43] value[45,50]
      value: Ident[45,50] value="value"
    declarations[2]: Declaration[71,92] name="--custom-prop3" name[71,85] value[87,92]
      value: Ident[87,92] value="value"
    declarations[3]: Declaration[113,134] name="--custom-prop4" name[113,127] value[129,134]
      value: Ident[129,134] value="value"
    declarations[4]: Declaration[165,186] name="--custom-prop5" name[165,179] value[181,186]
      value: Ident[181,186] value="value"
    rules[0]: AtRule[97,109] name="extends" name[98,105]
      prelude[0]: Whitespace[105,106] value=" "
      prelude[1]: String[106,109] value="x" value[107,108]
    rules[1]: QualifiedRule[139,162] block[143,162]
      prelude[0]: Delim[139,140] value="&"
      prelude[1]: Whitespace[140,141] value=" "
      prelude[2]: Ident[141,142] value="b"
      prelude[3]: Whitespace[142,143] value=" "
      declarations: Declaration[146,157] name="prop" name[146,150] value[152,157]
        value: Ident[152,157] value="value"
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
