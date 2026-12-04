## tokenizes: tokens

```
export[9,15] {[16,17] name[18,21] name[22,24] string[25,46|26,45]=" right-curlybrace} " }[47,48] name[49,53] string[54,65|55,64]="./mod0.js" ;[65,66] export[75,81] {[82,83] name[84,87] name[88,90] string[91,111|92,110]=" {left-curlybrace " }[112,113] name[114,118] string[119,130|120,129]="./mod1.js" ;[130,131] export[140,146] {[147,148] name[149,152] name[153,155] string[156,175|157,174]=" {curlybrackets} " }[176,177] name[178,182] string[183,194|184,193]="./mod2.js" ;[194,195] export[204,210] {[211,212] name[213,216] name[217,219] string[220,241|221,240]=" right-curlybrace} " }[242,243] name[244,248] string[249,260|250,259]="./mod0.js" ;[260,261] export[270,276] {[277,278] name[279,282] name[283,285] string[286,306|287,305]=" {left-curlybrace " }[307,308] name[309,313] string[314,325|315,324]="./mod1.js" ;[325,326] export[335,341] {[342,343] name[344,347] name[348,350] string[351,370|352,369]=" {curlybrackets} " }[371,372] name[373,377] string[378,389|379,388]="./mod2.js" ;[389,390] end=390
```

## parses: tree

```
Program[0,390] sourceType="module"
  body[0]: ExportNamedDeclaration[9,66]
    specifiers: ExportSpecifier[18,46]
      local: Identifier[18,21] name="foo"
      exported: Literal[25,46] value=" right-curlybrace} " raw="\" right-curlybrace} \""
    source: Literal[54,65] value="./mod0.js" raw="'./mod0.js'"
  body[1]: ExportNamedDeclaration[75,131]
    specifiers: ExportSpecifier[84,111]
      local: Identifier[84,87] name="foo"
      exported: Literal[91,111] value=" {left-curlybrace " raw="\" {left-curlybrace \""
    source: Literal[119,130] value="./mod1.js" raw="'./mod1.js'"
  body[2]: ExportNamedDeclaration[140,195]
    specifiers: ExportSpecifier[149,175]
      local: Identifier[149,152] name="foo"
      exported: Literal[156,175] value=" {curlybrackets} " raw="\" {curlybrackets} \""
    source: Literal[183,194] value="./mod2.js" raw="'./mod2.js'"
  body[3]: ExportNamedDeclaration[204,261]
    specifiers: ExportSpecifier[213,241]
      local: Identifier[213,216] name="foo"
      exported: Literal[220,241] value=" right-curlybrace} " raw="' right-curlybrace} '"
    source: Literal[249,260] value="./mod0.js" raw="'./mod0.js'"
  body[4]: ExportNamedDeclaration[270,326]
    specifiers: ExportSpecifier[279,306]
      local: Identifier[279,282] name="foo"
      exported: Literal[286,306] value=" {left-curlybrace " raw="' {left-curlybrace '"
    source: Literal[314,325] value="./mod1.js" raw="'./mod1.js'"
  body[5]: ExportNamedDeclaration[335,390]
    specifiers: ExportSpecifier[344,370]
      local: Identifier[344,347] name="foo"
      exported: Literal[351,370] value=" {curlybrackets} " raw="' {curlybrackets} '"
    source: Literal[378,389] value="./mod2.js" raw="'./mod2.js'"
```

## parses: errors

```
warning[220,241]:duplicate-export warning[286,306]:duplicate-export warning[351,370]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export ' right-curlybrace} ' (5:24)
```
