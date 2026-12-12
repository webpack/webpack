## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] ident[5,11] colon[11,12] whitespace[12,13] function[13,18|13,17] number[18,22]number whitespace[22,23] delim[23,24] whitespace[24,25] function[25,29|25,28] ident[29,50] right-parenthesis[50,51] right-parenthesis[51,52] semicolon[52,53] whitespace[53,56] ident[56,61] colon[61,62] whitespace[62,63] ident[63,75] whitespace[75,76] left-parenthesis[76,77] percentage[77,81|77,80]integer whitespace[81,82] delim[82,83] whitespace[83,84] dimension[84,88|84,86|86,88]integer right-parenthesis[88,89] semicolon[89,90] whitespace[90,93] ident[93,99] colon[99,100] whitespace[100,101] function[101,111|101,110] whitespace[111,112] percentage[112,116|112,115]integer whitespace[116,117] delim[117,118] whitespace[118,119] dimension[119,124|119,122|122,124]integer whitespace[124,125] right-parenthesis[125,126] semicolon[126,127] whitespace[127,130] ident[130,140] colon[140,141] whitespace[141,142] warning[154,155]:unexpected-character-in-url bad-url[142,188] whitespace[188,193] right-parenthesis[193,194] whitespace[194,195] ident[195,201] whitespace[201,202] ident[202,211] semicolon[211,212] whitespace[212,215] ident[215,231] colon[231,232] whitespace[232,233] url[233,243|242,242] whitespace[243,248] ident[248,254] whitespace[254,255] ident[255,261] whitespace[261,266] ident[266,275] whitespace[275,280] ident[280,285] semicolon[285,286] right-curly-bracket[286,287] whitespace[287,288] end=288
```

## parses: tree

```
Stylesheet[0,288]
  rules: QualifiedRule[0,287] block[4,287]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    declarations[0]: Declaration[5,52] name="height" name[5,11] value[13,52]
      value: Function[13,52] name="calc" name[13,17]
        value[0]: Number[18,22] value=-0.5 value[18,22]
        value[1]: Whitespace[22,23] value=" "
        value[2]: Delim[23,24] value="*"
        value[3]: Whitespace[24,25] value=" "
        value[4]: Function[25,51] name="var" name[25,28]
          value: Ident[29,50] value="ei-table-cell-padding"
    declarations[1]: Declaration[56,89] name="width" name[56,61] value[63,89]
      value[0]: Ident[63,75] value="-webkit-calc"
      value[1]: Whitespace[75,76] value="\n"
      value[2]: SimpleBlock[76,89] value="("
        value[0]: Percentage[77,81] value=100 integer value[77,80]
        value[1]: Whitespace[81,82] value=" "
        value[2]: Delim[82,83] value="+"
        value[3]: Whitespace[83,84] value=" "
        value[4]: Dimension[84,88] name="px" value=20 integer name[86,88] value[84,86]
    declarations[2]: Declaration[93,126] name="margin" name[93,99] value[101,126]
      value: Function[101,126] name="-moz-calc" name[101,110]
        value[0]: Whitespace[111,112] value="\n"
        value[1]: Percentage[112,116] value=100 integer value[112,115]
        value[2]: Whitespace[116,117] value="\n"
        value[3]: Delim[117,118] value="-"
        value[4]: Whitespace[118,119] value="\n"
        value[5]: Dimension[119,124] name="px" value=320 integer name[122,124] value[119,122]
        value[6]: Whitespace[124,125] value="\n"
    declarations[3]: Declaration[130,211] name="background" name[130,140] value[142,211]
      value[0]: BadUrl[142,188] value="url(\n    var( audience-network-checkbox-image)"
      value[1]: Whitespace[188,193] value="\n    "
      value[2]: RightParenthesis[193,194] value=")"
      value[3]: Whitespace[194,195] value=" "
      value[4]: Ident[195,201] value="center"
      value[5]: Whitespace[201,202] value=" "
      value[6]: Ident[202,211] value="no-repeat"
    declarations[4]: Declaration[215,285] name="background-image" name[215,231] value[233,285]
      value[0]: Url[233,243] value[242,242]
      value[1]: Whitespace[243,248] value="\n    "
      value[2]: Ident[248,254] value="center"
      value[3]: Whitespace[254,255] value=" "
      value[4]: Ident[255,261] value="center"
      value[5]: Whitespace[261,266] value="\n    "
      value[6]: Ident[266,275] value="no-repeat"
      value[7]: Whitespace[275,280] value="\n    "
      value[8]: Ident[280,285] value="black"
```

## parses: errors

```
warning[154,155]:unexpected-character-in-url
```

## prints {"mode":"beautify"}: code

```
div {
  height: calc(-0.5 * var(ei-table-cell-padding));
  width: -webkit-calc (100% + 20px);
  margin: -moz-calc(100% - 320px);
  background: url(
    var( audience-network-checkbox-image) ) center no-repeat;
  background-image: url(
    ) center center no-repeat black;
}
```

## prints {"mode":"minify"}: code

```
div{background:url(
    var( audience-network-checkbox-image))center no-repeat;background-image:url()center center no-repeat black;height:calc(-.5*var(ei-table-cell-padding));width:-webkit-calc (100% + 20px);margin:-moz-calc(100% - 320px)}
```

## prints {"mode":"copy"}: code

```
div {height: calc(-0.5 * var(ei-table-cell-padding));
  width: -webkit-calc
(100% + 20px);
  margin: -moz-calc(
100%
-
320px
);
  background: url(
    var( audience-network-checkbox-image)
    ) center no-repeat;
  background-image: url(
    )
    center center
    no-repeat
    black;}

```
