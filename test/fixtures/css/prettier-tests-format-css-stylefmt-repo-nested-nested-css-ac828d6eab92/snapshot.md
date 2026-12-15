## tokenizes: tokens

```
whitespace[0,5] delim[5,6] ident[6,9] whitespace[9,10] left-curly-bracket[10,11] ident[11,20] whitespace[20,23] colon[23,24] dimension[24,28|24,26|26,28]integer whitespace[28,34] semicolon[34,35] whitespace[35,40] delim[40,41] delim[41,42] ident[42,50] whitespace[50,55] left-curly-bracket[55,56] whitespace[56,57] ident[57,64] colon[64,65] whitespace[65,66] dimension[66,70|66,68|68,70]integer semicolon[70,71] whitespace[71,74] delim[74,75] ident[75,85] left-curly-bracket[85,86] whitespace[86,93] ident[93,98] whitespace[98,105] colon[105,106] whitespace[106,112] ident[112,115] whitespace[115,120] semicolon[120,121] whitespace[121,126] right-curly-bracket[126,127] whitespace[127,139] delim[139,140] whitespace[140,146] delim[146,147] ident[147,157] whitespace[157,163] left-curly-bracket[163,164] whitespace[164,167] ident[167,172] colon[172,173] ident[173,177] semicolon[177,178] whitespace[178,180] right-curly-bracket[180,181] right-curly-bracket[181,182] whitespace[182,186] right-curly-bracket[186,187] whitespace[187,188] end=188
```

## parses: tree

```
Stylesheet[0,188]
  rules: QualifiedRule[5,187] block[10,187]
    prelude[0]: Delim[5,6] value="."
    prelude[1]: Ident[6,9] value="foo"
    prelude[2]: Whitespace[9,10] value=" "
    declarations: Declaration[11,34] name="font-size" name[11,20] value[24,28]
      value: Dimension[24,28] name="px" value=12 integer name[26,28] value[24,26]
    rules: QualifiedRule[40,182] block[55,182]
      prelude[0]: Delim[40,41] value=">"
      prelude[1]: Delim[41,42] value="."
      prelude[2]: Ident[42,50] value="nested-1"
      prelude[3]: Whitespace[50,55] value="\n \n  "
      declarations: Declaration[57,70] name="padding" name[57,64] value[66,70]
        value: Dimension[66,70] name="px" value=10 integer name[68,70] value[66,68]
      rules[0]: QualifiedRule[74,127] block[85,127]
        prelude[0]: Delim[74,75] value="."
        prelude[1]: Ident[75,85] value="nested-2-1"
        declarations: Declaration[93,120] name="color" name[93,98] value[112,115]
          value: Ident[112,115] value="red"
      rules[1]: QualifiedRule[139,181] block[163,181]
        prelude[0]: Delim[139,140] value="+"
        prelude[1]: Whitespace[140,146] value="      "
        prelude[2]: Delim[146,147] value="."
        prelude[3]: Ident[147,157] value="nested-2-2"
        prelude[4]: Whitespace[157,163] value="      "
        declarations: Declaration[167,177] name="color" name[167,172] value[173,177]
          value: Ident[173,177] value="blue"
```

## prints {"mode":"beautify"}: code

```
.foo {
  font-size: 12px;

  > .nested-1 {
    padding: 10px;
    .nested-2-1 {
      color: red;
    }
    + .nested-2-2 {
      color: blue;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
.foo{font-size:12px;>.nested-1{padding:10px;.nested-2-1{color:red}+.nested-2-2{color:blue}}}
```

## prints {"mode":"copy"}: code

```
     .foo {font-size   :12px      ;


  >.nested-1
 
  {
padding: 10px;   .nested-2-1{
      color       :      red     ;
    }
           +      .nested-2-2      {
  color:blue;  }}



}

```
