## tokenizes: tokens

```
export[9,15] {[16,17] string[18,39|19,38]=" right-curlybrace} " }[40,41] name[42,46] string[47,58|48,57]="./mod0.js" ;[58,59] export[68,74] {[75,76] string[77,97|78,96]=" {left-curlybrace " }[98,99] name[100,104] string[105,116|106,115]="./mod1.js" ;[116,117] export[126,132] {[133,134] string[135,154|136,153]=" {curlybrackets} " }[155,156] name[157,161] string[162,173|163,172]="./mod2.js" ;[173,174] export[183,189] {[190,191] string[192,213|193,212]=" right-curlybrace} " }[214,215] name[216,220] string[221,232|222,231]="./mod0.js" ;[232,233] export[242,248] {[249,250] string[251,271|252,270]=" {left-curlybrace " }[272,273] name[274,278] string[279,290|280,289]="./mod1.js" ;[290,291] export[300,306] {[307,308] string[309,328|310,327]=" {curlybrackets} " }[329,330] name[331,335] string[336,347|337,346]="./mod2.js" ;[347,348] end=348
```

## parses: tree

```
Program[0,348] sourceType="module"
  body[0]: ExportNamedDeclaration[9,59]
    specifiers: ExportSpecifier[18,39]
      local: Literal[18,39] value=" right-curlybrace} " raw="\" right-curlybrace} \""
      exported: Literal[18,39] value=" right-curlybrace} " raw="\" right-curlybrace} \""
    source: Literal[47,58] value="./mod0.js" raw="'./mod0.js'"
  body[1]: ExportNamedDeclaration[68,117]
    specifiers: ExportSpecifier[77,97]
      local: Literal[77,97] value=" {left-curlybrace " raw="\" {left-curlybrace \""
      exported: Literal[77,97] value=" {left-curlybrace " raw="\" {left-curlybrace \""
    source: Literal[105,116] value="./mod1.js" raw="'./mod1.js'"
  body[2]: ExportNamedDeclaration[126,174]
    specifiers: ExportSpecifier[135,154]
      local: Literal[135,154] value=" {curlybrackets} " raw="\" {curlybrackets} \""
      exported: Literal[135,154] value=" {curlybrackets} " raw="\" {curlybrackets} \""
    source: Literal[162,173] value="./mod2.js" raw="'./mod2.js'"
  body[3]: ExportNamedDeclaration[183,233]
    specifiers: ExportSpecifier[192,213]
      local: Literal[192,213] value=" right-curlybrace} " raw="' right-curlybrace} '"
      exported: Literal[192,213] value=" right-curlybrace} " raw="' right-curlybrace} '"
    source: Literal[221,232] value="./mod0.js" raw="'./mod0.js'"
  body[4]: ExportNamedDeclaration[242,291]
    specifiers: ExportSpecifier[251,271]
      local: Literal[251,271] value=" {left-curlybrace " raw="' {left-curlybrace '"
      exported: Literal[251,271] value=" {left-curlybrace " raw="' {left-curlybrace '"
    source: Literal[279,290] value="./mod1.js" raw="'./mod1.js'"
  body[5]: ExportNamedDeclaration[300,348]
    specifiers: ExportSpecifier[309,328]
      local: Literal[309,328] value=" {curlybrackets} " raw="' {curlybrackets} '"
      exported: Literal[309,328] value=" {curlybrackets} " raw="' {curlybrackets} '"
    source: Literal[336,347] value="./mod2.js" raw="'./mod2.js'"
```

## parses: errors

```
warning[192,213]:duplicate-export warning[251,271]:duplicate-export warning[309,328]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export ' right-curlybrace} ' (5:17)
```
