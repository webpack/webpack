## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] dimension[7,11|7,9|9,11]integer whitespace[11,12] delim[12,13] whitespace[13,14] dimension[14,18|14,16|16,18]integer semicolon[18,19] whitespace[19,20] at-keyword[20,26|21,26] whitespace[26,27] dimension[27,31|27,29|29,31]integer dimension[31,36|31,34|34,36]integer semicolon[36,37] whitespace[37,38] at-keyword[38,44|39,44] whitespace[44,46] dimension[46,50|46,48|48,50]integer whitespace[50,52] delim[52,53] whitespace[53,55] dimension[55,59|55,57|57,59]integer whitespace[59,61] semicolon[61,62] whitespace[62,63] at-keyword[63,69|64,69] whitespace[69,70] dimension[70,74|70,72|72,74]integer whitespace[74,79] delim[79,80] whitespace[80,85] dimension[85,89|85,87|87,89]integer whitespace[89,94] semicolon[94,95] whitespace[95,96] at-keyword[96,102|97,102] whitespace[102,103] dimension[103,107|103,105|105,107]integer whitespace[107,108] delim[108,109] whitespace[109,110] dimension[110,114|110,112|112,114]integer whitespace[114,115] semicolon[115,116] whitespace[116,117] at-keyword[117,123|118,123] whitespace[123,125] dimension[125,129|125,127|127,129]integer whitespace[129,131] delim[131,132] whitespace[132,134] dimension[134,138|134,136|136,138]integer whitespace[138,140] semicolon[140,141] whitespace[141,142] at-keyword[142,148|143,148] whitespace[148,149] delim[149,150] ident[150,233] whitespace[233,234] delim[234,235] whitespace[235,236] delim[236,237] ident[237,320] semicolon[320,321] whitespace[321,322] end=322
```

## parses: tree

```
Stylesheet[0,322]
  rules[0]: AtRule[0,18] name="debug" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Dimension[7,11] name="em" value=10 integer name[9,11] value[7,9]
    prelude[2]: Whitespace[11,12] value=" "
    prelude[3]: Delim[12,13] value="+"
    prelude[4]: Whitespace[13,14] value=" "
    prelude[5]: Dimension[14,18] name="em" value=12 integer name[16,18] value[14,16]
  rules[1]: AtRule[20,36] name="debug" name[21,26]
    prelude[0]: Whitespace[26,27] value=" "
    prelude[1]: Dimension[27,31] name="em" value=10 integer name[29,31] value[27,29]
    prelude[2]: Dimension[31,36] name="em" value=12 integer name[34,36] value[31,34]
  rules[2]: AtRule[38,61] name="debug" name[39,44]
    prelude[0]: Whitespace[44,46] value="  "
    prelude[1]: Dimension[46,50] name="em" value=10 integer name[48,50] value[46,48]
    prelude[2]: Whitespace[50,52] value="  "
    prelude[3]: Delim[52,53] value="+"
    prelude[4]: Whitespace[53,55] value="  "
    prelude[5]: Dimension[55,59] name="em" value=12 integer name[57,59] value[55,57]
    prelude[6]: Whitespace[59,61] value="  "
  rules[3]: AtRule[63,94] name="debug" name[64,69]
    prelude[0]: Whitespace[69,70] value=" "
    prelude[1]: Dimension[70,74] name="em" value=10 integer name[72,74] value[70,72]
    prelude[2]: Whitespace[74,79] value="\n    "
    prelude[3]: Delim[79,80] value="+"
    prelude[4]: Whitespace[80,85] value="\n    "
    prelude[5]: Dimension[85,89] name="em" value=12 integer name[87,89] value[85,87]
    prelude[6]: Whitespace[89,94] value="\n    "
  rules[4]: AtRule[96,115] name="debug" name[97,102]
    prelude[0]: Whitespace[102,103] value="\n"
    prelude[1]: Dimension[103,107] name="em" value=10 integer name[105,107] value[103,105]
    prelude[2]: Whitespace[107,108] value="\n"
    prelude[3]: Delim[108,109] value="+"
    prelude[4]: Whitespace[109,110] value="\n"
    prelude[5]: Dimension[110,114] name="em" value=12 integer name[112,114] value[110,112]
    prelude[6]: Whitespace[114,115] value="\n"
  rules[5]: AtRule[117,140] name="debug" name[118,123]
    prelude[0]: Whitespace[123,125] value="\n\n"
    prelude[1]: Dimension[125,129] name="em" value=10 integer name[127,129] value[125,127]
    prelude[2]: Whitespace[129,131] value="\n\n"
    prelude[3]: Delim[131,132] value="+"
    prelude[4]: Whitespace[132,134] value="\n\n"
    prelude[5]: Dimension[134,138] name="em" value=12 integer name[136,138] value[134,136]
    prelude[6]: Whitespace[138,140] value="\n\n"
  rules[6]: AtRule[142,320] name="debug" name[143,148]
    prelude[0]: Whitespace[148,149] value=" "
    prelude[1]: Delim[149,150] value="$"
    prelude[2]: Ident[150,233] value="very-very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-var"
    prelude[3]: Whitespace[233,234] value=" "
    prelude[4]: Delim[234,235] value="+"
    prelude[5]: Whitespace[235,236] value=" "
    prelude[6]: Delim[236,237] value="$"
    prelude[7]: Ident[237,320] value="very-very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-var"
```

## prints {"mode":"beautify"}: code

```
@debug 10em + 12em;
@debug 10em+12em;
@debug 10em + 12em;
@debug 10em + 12em;
@debug 10em + 12em;
@debug 10em + 12em;
@debug $very-very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-var
  +
  $very-very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-var;

```

## prints {"mode":"copy"}: code

```
@debug 10em + 12em;
@debug 10em+12em;
@debug  10em  +  12em  ;
@debug 10em
    +
    12em
    ;
@debug
10em
+
12em
;
@debug

10em

+

12em

;
@debug $very-very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-var + $very-very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-var;

```

## prints {"mode":"minify"}: code

```
@debug 10em + 12em;@debug 10em+12em;@debug 10em + 12em;@debug 10em + 12em;@debug 10em + 12em;@debug 10em + 12em;@debug $very-very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-var + $very-very-very-very-very-very-very-very-very-very-very-very-very-very-very-long-var;
```
