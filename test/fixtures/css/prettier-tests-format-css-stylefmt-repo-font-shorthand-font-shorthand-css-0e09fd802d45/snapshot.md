## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,11] ident[11,15] colon[15,16] whitespace[16,17] ident[17,23] whitespace[23,24] ident[24,30] whitespace[30,31] dimension[31,35|31,33|33,35]integer delim[35,36] number[36,37]integer whitespace[37,38] string[38,46|39,45] semicolon[46,47] ident[47,51] colon[51,52] whitespace[52,53] ident[53,59] whitespace[59,60] ident[60,66] whitespace[66,67] ident[67,73] whitespace[73,74] dimension[74,78|74,76|76,78]integer delim[78,79] dimension[79,83|79,81|81,83]integer whitespace[83,84] ident[84,90] semicolon[90,91] whitespace[91,94] ident[94,98] colon[98,99] ident[99,105] whitespace[105,106] number[106,109]integer whitespace[109,110] dimension[110,117|110,115|115,117]number delim[117,118] number[118,121]number whitespace[121,123] string[123,131|124,130] comma[131,132] whitespace[132,133] ident[133,143] semicolon[143,144] whitespace[144,145] right-curly-bracket[145,146] whitespace[146,147] end=147
```

## parses: tree

```
Stylesheet[0,147]
  rules: QualifiedRule[0,146] block[7,146]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    prelude[2]: Whitespace[6,7] value=" "
    declarations[0]: Declaration[11,46] name="font" name[11,15] value[17,46]
      value[0]: Ident[17,23] value="normal"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Ident[24,30] value="normal"
      value[3]: Whitespace[30,31] value=" "
      value[4]: Dimension[31,35] name="px" value=24 integer name[33,35] value[31,33]
      value[5]: Delim[35,36] value="/"
      value[6]: Number[36,37] value=1 integer value[36,37]
      value[7]: Whitespace[37,38] value=" "
      value[8]: String[38,46] value="myfont" value[39,45]
    declarations[1]: Declaration[47,90] name="font" name[47,51] value[53,90]
      value[0]: Ident[53,59] value="normal"
      value[1]: Whitespace[59,60] value=" "
      value[2]: Ident[60,66] value="normal"
      value[3]: Whitespace[66,67] value=" "
      value[4]: Ident[67,73] value="normal"
      value[5]: Whitespace[73,74] value=" "
      value[6]: Dimension[74,78] name="px" value=12 integer name[76,78] value[74,76]
      value[7]: Delim[78,79] value="/"
      value[8]: Dimension[79,83] name="px" value=20 integer name[81,83] value[79,81]
      value[9]: Whitespace[83,84] value=" "
      value[10]: Ident[84,90] value="myfont"
    declarations[2]: Declaration[94,143] name="font" name[94,98] value[99,143]
      value[0]: Ident[99,105] value="normal"
      value[1]: Whitespace[105,106] value=" "
      value[2]: Number[106,109] value=300 integer value[106,109]
      value[3]: Whitespace[109,110] value=" "
      value[4]: Dimension[110,117] name="em" value=0.875 name[115,117] value[110,115]
      value[5]: Delim[117,118] value="/"
      value[6]: Number[118,121] value=1.3 value[118,121]
      value[7]: Whitespace[121,123] value="  "
      value[8]: String[123,131] value="myfont" value[124,130]
      value[9]: Comma[131,132] value=","
      value[10]: Whitespace[132,133] value=" "
      value[11]: Ident[133,143] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
.class {
  font: normal normal 24px/1 "myfont";
  font: normal normal normal 12px/20px myfont;
  font:
    normal 300 0.875em/1.3 "myfont",
    sans-serif;
}

```

## prints {"mode":"minify"}: code

```
.class{font:24px/1 myfont;font:12px/20px myfont;font:300 .875em/1.3 myfont,sans-serif}
```

## prints {"mode":"copy"}: code

```
.class {
  font: normal normal 24px/1 "myfont";font: normal normal normal 12px/20px myfont;
  font:normal 300 0.875em/1.3  "myfont", sans-serif;
}

```
