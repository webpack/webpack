## tokenizes: tokens

```
colon[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,13] colon[13,14] number[14,15]integer semicolon[15,16] right-curly-bracket[16,17] whitespace[17,18] delim[18,19] ident[19,23] left-curly-bracket[23,24] ident[24,30] colon[30,31] dimension[31,34|31,32|32,34]integer semicolon[34,35] ident[35,42] colon[42,43] function[43,48|43,47] dimension[48,51|48,49|49,51]integer whitespace[51,52] delim[52,53] whitespace[53,54] number[54,55]integer right-parenthesis[55,56] semicolon[56,57] ident[57,70] colon[70,71] dimension[71,74|71,72|72,74]integer semicolon[74,75] ident[75,80] colon[80,81] function[81,85|81,84] number[85,87]integer whitespace[87,88] number[88,91]integer whitespace[91,92] number[92,95]integer right-parenthesis[95,96] semicolon[96,97] right-curly-bracket[97,98] whitespace[98,99] end=99
```

## parses: tree

```
Stylesheet[0,99]
  rules[0]: QualifiedRule[0,17] block[5,17]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    declarations: Declaration[6,15] name="--v-291" name[6,13] value[14,15]
      value: Number[14,15] value=0 integer value[14,15]
  rules[1]: QualifiedRule[18,98] block[23,98]
    prelude[0]: Delim[18,19] value="."
    prelude[1]: Ident[19,23] value="x291"
    declarations[0]: Declaration[24,34] name="margin" name[24,30] value[31,34]
      value: Dimension[31,34] name="px" value=5 integer name[32,34] value[31,32]
    declarations[1]: Declaration[35,56] name="padding" name[35,42] value[43,56]
      value: Function[43,56] name="calc" name[43,47]
        value[0]: Dimension[48,51] name="px" value=5 integer name[49,51] value[48,49]
        value[1]: Whitespace[51,52] value=" "
        value[2]: Delim[52,53] value="*"
        value[3]: Whitespace[53,54] value=" "
        value[4]: Number[54,55] value=2 integer value[54,55]
    declarations[2]: Declaration[57,74] name="border-radius" name[57,70] value[71,74]
      value: Dimension[71,74] name="px" value=3 integer name[72,74] value[71,72]
    declarations[3]: Declaration[75,96] name="color" name[75,80] value[81,96]
      value: Function[81,96] name="rgb" name[81,84]
        value[0]: Number[85,87] value=36 integer value[85,87]
        value[1]: Whitespace[87,88] value=" "
        value[2]: Number[88,91] value=108 integer value[88,91]
        value[3]: Whitespace[91,92] value=" "
        value[4]: Number[92,95] value=252 integer value[92,95]
```

## prints {"mode":"beautify"}: code

```
:root {
  --v-291: 0;
}
.x291 {
  margin: 5px;
  padding: calc(5px * 2);
  border-radius: 3px;
  color: rgb(36 108 252);
}

```

## prints {"mode":"minify"}: code

```
:root{--v-291:0}.x291{color:#246cfc;border-radius:3px;margin:5px;padding:10px}
```

## prints {"mode":"copy"}: code

```
:root{--v-291:0;}
.x291{margin:5px;padding:calc(5px * 2);border-radius:3px;color:rgb(36 108 252);}

```
