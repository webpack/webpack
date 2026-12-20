## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,8] ident[8,14] colon[14,15] whitespace[15,16] ident[16,22] colon[22,23] ident[23,39] delim[39,40] ident[40,49] delim[49,50] function[50,61|50,60] ident[61,69] delim[69,70] number[70,71]integer right-parenthesis[71,72] semicolon[72,73] whitespace[73,74] right-curly-bracket[74,75] whitespace[75,77] delim[77,78] ident[78,81] whitespace[81,82] left-curly-bracket[82,83] whitespace[83,88] ident[88,94] colon[94,95] whitespace[95,96] ident[96,102] colon[102,103] ident[103,119] delim[119,120] ident[120,129] delim[129,130] function[130,139|130,138] ident[139,146] delim[146,147] string[147,154|148,153] comma[154,155] ident[155,168] delim[168,169] string[169,175|170,174] comma[175,176] ident[176,187] delim[187,188] string[188,194|189,193] right-parenthesis[194,195] semicolon[195,196] whitespace[196,201] ident[201,207] colon[207,208] whitespace[208,209] ident[209,215] colon[215,216] ident[216,232] delim[232,233] ident[233,242] delim[242,243] function[243,250|243,249] ident[250,255] delim[255,256] string[256,265|257,264] comma[265,266] whitespace[266,267] ident[267,276] delim[276,277] number[277,279]integer comma[279,280] whitespace[280,281] ident[281,289] delim[289,290] number[290,291]integer right-parenthesis[291,292] whitespace[292,293] ident[293,299] colon[299,300] ident[300,316] delim[316,317] ident[317,326] delim[326,327] function[327,334|327,333] ident[334,339] delim[339,340] string[340,349|341,348] comma[349,350] whitespace[350,351] ident[351,360] delim[360,361] number[361,364]integer comma[364,365] whitespace[365,366] ident[366,374] delim[374,375] number[375,376]integer right-parenthesis[376,377] semicolon[377,378] whitespace[378,383] ident[383,393] colon[393,394] whitespace[394,395] string[395,483|396,482] semicolon[483,484] whitespace[484,485] right-curly-bracket[485,486] whitespace[486,487] end=487
```

## parses: tree

```
Stylesheet[0,487]
  rules[0]: QualifiedRule[0,75] block[4,75]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    declarations: Declaration[8,72] name="filter" name[8,14] value[16,72]
      value[0]: Ident[16,22] value="progid"
      value[1]: Colon[22,23] value=":"
      value[2]: Ident[23,39] value="DXImageTransform"
      value[3]: Delim[39,40] value="."
      value[4]: Ident[40,49] value="Microsoft"
      value[5]: Delim[49,50] value="."
      value[6]: Function[50,72] name="BasicImage" name[50,60]
        value[0]: Ident[61,69] value="rotation"
        value[1]: Delim[69,70] value="="
        value[2]: Number[70,71] value=3 integer value[70,71]
  rules[1]: QualifiedRule[77,486] block[82,486]
    prelude[0]: Delim[77,78] value="."
    prelude[1]: Ident[78,81] value="bar"
    prelude[2]: Whitespace[81,82] value=" "
    declarations[0]: Declaration[88,195] name="filter" name[88,94] value[96,195]
      value[0]: Ident[96,102] value="progid"
      value[1]: Colon[102,103] value=":"
      value[2]: Ident[103,119] value="DXImageTransform"
      value[3]: Delim[119,120] value="."
      value[4]: Ident[120,129] value="Microsoft"
      value[5]: Delim[129,130] value="."
      value[6]: Function[130,195] name="gradient" name[130,138]
        value[0]: Ident[139,146] value="enabled"
        value[1]: Delim[146,147] value="="
        value[2]: String[147,154] value="false" value[148,153]
        value[3]: Comma[154,155] value=","
        value[4]: Ident[155,168] value="startColorstr"
        value[5]: Delim[168,169] value="="
        value[6]: String[169,175] value="#fff" value[170,174]
        value[7]: Comma[175,176] value=","
        value[8]: Ident[176,187] value="endColorstr"
        value[9]: Delim[187,188] value="="
        value[10]: String[188,194] value="#000" value[189,193]
    declarations[1]: Declaration[201,377] name="filter" name[201,207] value[209,377]
      value[0]: Ident[209,215] value="progid"
      value[1]: Colon[215,216] value=":"
      value[2]: Ident[216,232] value="DXImageTransform"
      value[3]: Delim[232,233] value="."
      value[4]: Ident[233,242] value="Microsoft"
      value[5]: Delim[242,243] value="."
      value[6]: Function[243,292] name="Shadow" name[243,249]
        value[0]: Ident[250,255] value="color"
        value[1]: Delim[255,256] value="="
        value[2]: String[256,265] value="#042b47" value[257,264]
        value[3]: Comma[265,266] value=","
        value[4]: Whitespace[266,267] value=" "
        value[5]: Ident[267,276] value="Direction"
        value[6]: Delim[276,277] value="="
        value[7]: Number[277,279] value=45 integer value[277,279]
        value[8]: Comma[279,280] value=","
        value[9]: Whitespace[280,281] value=" "
        value[10]: Ident[281,289] value="Strength"
        value[11]: Delim[289,290] value="="
        value[12]: Number[290,291] value=6 integer value[290,291]
      value[7]: Whitespace[292,293] value=" "
      value[8]: Ident[293,299] value="progid"
      value[9]: Colon[299,300] value=":"
      value[10]: Ident[300,316] value="DXImageTransform"
      value[11]: Delim[316,317] value="."
      value[12]: Ident[317,326] value="Microsoft"
      value[13]: Delim[326,327] value="."
      value[14]: Function[327,377] name="Shadow" name[327,333]
        value[0]: Ident[334,339] value="color"
        value[1]: Delim[339,340] value="="
        value[2]: String[340,349] value="#042b47" value[341,348]
        value[3]: Comma[349,350] value=","
        value[4]: Whitespace[350,351] value=" "
        value[5]: Ident[351,360] value="Direction"
        value[6]: Delim[360,361] value="="
        value[7]: Number[361,364] value=135 integer value[361,364]
        value[8]: Comma[364,365] value=","
        value[9]: Whitespace[365,366] value=" "
        value[10]: Ident[366,374] value="Strength"
        value[11]: Delim[374,375] value="="
        value[12]: Number[375,376] value=6 integer value[375,376]
    declarations[2]: Declaration[383,483] name="-ms-filter" name[383,393] value[395,483]
      value: String[395,483] value="progid:DXImageTransform.Microsoft.gradient(startColorstr=#fad59f, endColorstr=#fa9907)" value[396,482]
```

## prints {"mode":"beautify"}: code

```
div {
  filter: progid:DXImageTransform.Microsoft.BasicImage(rotation=3);
}

.bar {
  filter: progid:DXImageTransform.Microsoft.gradient(enabled='false',startColorstr='#fff',endColorstr='#000');
  filter: progid:DXImageTransform.Microsoft.Shadow(color='#042b47', Direction=45, Strength=6) progid:DXImageTransform.Microsoft.Shadow(color='#042b47', Direction=135, Strength=6);
  -ms-filter: "progid:DXImageTransform.Microsoft.gradient(startColorstr=#fad59f, endColorstr=#fa9907)";
}

```

## prints {"mode":"minify"}: code

```
div{filter:progid:DXImageTransform.Microsoft.BasicImage(rotation=3)}.bar{filter:progid:DXImageTransform.Microsoft.gradient(enabled="false",startColorstr="#fff",endColorstr="#000");filter:progid:DXImageTransform.Microsoft.Shadow(color="#042b47",Direction=45,Strength=6)progid:DXImageTransform.Microsoft.Shadow(color="#042b47",Direction=135,Strength=6);-ms-filter:"progid:DXImageTransform.Microsoft.gradient(startColorstr=#fad59f, endColorstr=#fa9907)"}
```

## prints {"mode":"copy"}: code

```
div {
  filter: progid:DXImageTransform.Microsoft.BasicImage(rotation=3);
}

.bar {
    filter: progid:DXImageTransform.Microsoft.gradient(enabled='false',startColorstr='#fff',endColorstr='#000');
    filter: progid:DXImageTransform.Microsoft.Shadow(color='#042b47', Direction=45, Strength=6) progid:DXImageTransform.Microsoft.Shadow(color='#042b47', Direction=135, Strength=6);
    -ms-filter: "progid:DXImageTransform.Microsoft.gradient(startColorstr=#fad59f, endColorstr=#fa9907)";
}

```
