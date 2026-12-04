## tokenizes: tokens

```
export[9,15] {[16,17] string[18,39|19,38]=" right-curlybrace} " name[40,42] string[43,64|44,63]=" right-curlybrace} " }[65,66] name[67,71] string[72,83|73,82]="./mod0.js" ;[83,84] export[93,99] {[100,101] string[102,122|103,121]=" {left-curlybrace " name[123,125] string[126,146|127,145]=" {left-curlybrace " }[147,148] name[149,153] string[154,165|155,164]="./mod1.js" ;[165,166] export[175,181] {[182,183] string[184,203|185,202]=" {curlybrackets} " name[204,206] string[207,226|208,225]=" {curlybrackets} " }[227,228] name[229,233] string[234,245|235,244]="./mod2.js" ;[245,246] export[255,261] {[262,263] string[264,285|265,284]=" right-curlybrace} " name[286,288] string[289,310|290,309]=" right-curlybrace} " }[311,312] name[313,317] string[318,329|319,328]="./mod0.js" ;[329,330] export[339,345] {[346,347] string[348,368|349,367]=" {left-curlybrace " name[369,371] string[372,392|373,391]=" {left-curlybrace " }[393,394] name[395,399] string[400,411|401,410]="./mod1.js" ;[411,412] export[421,427] {[428,429] string[430,449|431,448]=" {curlybrackets} " name[450,452] string[453,472|454,471]=" {curlybrackets} " }[473,474] name[475,479] string[480,491|481,490]="./mod2.js" ;[491,492] end=492
```

## parses: tree

```
Program[0,492] sourceType="module"
  body[0]: ExportNamedDeclaration[9,84]
    specifiers: ExportSpecifier[18,64]
      local: Literal[18,39] value=" right-curlybrace} " raw="\" right-curlybrace} \""
      exported: Literal[43,64] value=" right-curlybrace} " raw="\" right-curlybrace} \""
    source: Literal[72,83] value="./mod0.js" raw="'./mod0.js'"
  body[1]: ExportNamedDeclaration[93,166]
    specifiers: ExportSpecifier[102,146]
      local: Literal[102,122] value=" {left-curlybrace " raw="\" {left-curlybrace \""
      exported: Literal[126,146] value=" {left-curlybrace " raw="\" {left-curlybrace \""
    source: Literal[154,165] value="./mod1.js" raw="'./mod1.js'"
  body[2]: ExportNamedDeclaration[175,246]
    specifiers: ExportSpecifier[184,226]
      local: Literal[184,203] value=" {curlybrackets} " raw="\" {curlybrackets} \""
      exported: Literal[207,226] value=" {curlybrackets} " raw="\" {curlybrackets} \""
    source: Literal[234,245] value="./mod2.js" raw="'./mod2.js'"
  body[3]: ExportNamedDeclaration[255,330]
    specifiers: ExportSpecifier[264,310]
      local: Literal[264,285] value=" right-curlybrace} " raw="' right-curlybrace} '"
      exported: Literal[289,310] value=" right-curlybrace} " raw="' right-curlybrace} '"
    source: Literal[318,329] value="./mod0.js" raw="'./mod0.js'"
  body[4]: ExportNamedDeclaration[339,412]
    specifiers: ExportSpecifier[348,392]
      local: Literal[348,368] value=" {left-curlybrace " raw="' {left-curlybrace '"
      exported: Literal[372,392] value=" {left-curlybrace " raw="' {left-curlybrace '"
    source: Literal[400,411] value="./mod1.js" raw="'./mod1.js'"
  body[5]: ExportNamedDeclaration[421,492]
    specifiers: ExportSpecifier[430,472]
      local: Literal[430,449] value=" {curlybrackets} " raw="' {curlybrackets} '"
      exported: Literal[453,472] value=" {curlybrackets} " raw="' {curlybrackets} '"
    source: Literal[480,491] value="./mod2.js" raw="'./mod2.js'"
```

## parses: errors

```
warning[289,310]:duplicate-export warning[372,392]:duplicate-export warning[453,472]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export ' right-curlybrace} ' (5:42)
```
