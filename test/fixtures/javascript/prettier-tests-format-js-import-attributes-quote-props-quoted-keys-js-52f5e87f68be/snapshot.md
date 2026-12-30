## tokenizes: tokens

```
import[0,6] name[7,12] name[13,17] string[18,28|19,27]="./mod.js" with[29,33] {[34,35] string[36,42|37,41]="type" :[42,43] string[43,49|44,48]="json" }[50,51] ;[51,52] import[53,59] name[60,65] name[66,70] string[71,81|72,80]="./mod.js" with[82,86] {[87,88] string[89,97|90,96]="foobar" :[97,98] string[98,104|99,103]="json" }[105,106] ;[106,107] import[108,114] name[115,120] name[121,125] string[126,136|127,135]="./mod.js" with[137,141] {[142,143] string[144,154|145,153]="type-foo" :[155,156] string[156,162|157,161]="json" }[163,164] ;[164,165] import[166,172] name[173,178] name[179,183] string[184,194|185,193]="./mod.js" with[195,199] {[200,201] string[202,210|203,209]="333foo" :[211,212] string[212,218|213,217]="json" }[219,220] ;[220,221] import[222,228] name[229,234] name[235,239] string[240,250|241,249]="./mod.js" with[251,255] {[256,257] string[258,261|259,260]="0" :[262,263] string[263,269|264,268]="json" }[270,271] ;[271,272] import[273,279] name[280,285] name[286,290] string[291,301|292,300]="./mod.js" with[302,306] {[307,308] string[309,313|310,312]="0n" :[314,315] string[315,321|316,320]="json" }[322,323] ;[323,324] import[325,331] name[332,337] name[338,342] string[343,353|344,352]="./mod.js" with[354,358] {[359,360] string[361,368|362,367]="33333" :[369,370] string[370,376|371,375]="json" }[377,378] ;[378,379] import[380,386] name[387,392] name[393,397] string[398,408|399,407]="./mod.js" with[409,413] {[414,415] string[416,424|417,423]="33333n" :[425,426] string[426,432|427,431]="json" }[433,434] ;[434,435] import[436,442] name[443,448] name[449,453] string[454,464|455,463]="./mod.js" with[465,469] {[470,471] string[472,480|473,479]="33333b" :[481,482] string[482,488|483,487]="json" }[489,490] ;[490,491] import[492,498] name[499,505] name[506,510] string[511,521|512,520]="./mod.js" with[522,526] {[527,528] string[529,536|530,535]="03333" :[537,538] string[538,544|539,543]="json" }[545,546] ;[546,547] end=548
```

## parses: tree

```
Program[0,548] sourceType="module"
  body[0]: ImportDeclaration[0,52]
    specifiers: ImportDefaultSpecifier[7,12]
      local: Identifier[7,12] name="json1"
    source: Literal[18,28] value="./mod.js" raw="'./mod.js'"
    attributes: ImportAttribute[36,49]
      key: Literal[36,42] value="type" raw="\"type\""
      value: Literal[43,49] value="json" raw="\"json\""
  body[1]: ImportDeclaration[53,107]
    specifiers: ImportDefaultSpecifier[60,65]
      local: Identifier[60,65] name="json2"
    source: Literal[71,81] value="./mod.js" raw="'./mod.js'"
    attributes: ImportAttribute[89,104]
      key: Literal[89,97] value="foobar" raw="\"foobar\""
      value: Literal[98,104] value="json" raw="\"json\""
  body[2]: ImportDeclaration[108,165]
    specifiers: ImportDefaultSpecifier[115,120]
      local: Identifier[115,120] name="json3"
    source: Literal[126,136] value="./mod.js" raw="'./mod.js'"
    attributes: ImportAttribute[144,162]
      key: Literal[144,154] value="type-foo" raw="\"type-foo\""
      value: Literal[156,162] value="json" raw="\"json\""
  body[3]: ImportDeclaration[166,221]
    specifiers: ImportDefaultSpecifier[173,178]
      local: Identifier[173,178] name="json4"
    source: Literal[184,194] value="./mod.js" raw="'./mod.js'"
    attributes: ImportAttribute[202,218]
      key: Literal[202,210] value="333foo" raw="\"333foo\""
      value: Literal[212,218] value="json" raw="\"json\""
  body[4]: ImportDeclaration[222,272]
    specifiers: ImportDefaultSpecifier[229,234]
      local: Identifier[229,234] name="json5"
    source: Literal[240,250] value="./mod.js" raw="'./mod.js'"
    attributes: ImportAttribute[258,269]
      key: Literal[258,261] value="0" raw="\"0\""
      value: Literal[263,269] value="json" raw="\"json\""
  body[5]: ImportDeclaration[273,324]
    specifiers: ImportDefaultSpecifier[280,285]
      local: Identifier[280,285] name="json6"
    source: Literal[291,301] value="./mod.js" raw="'./mod.js'"
    attributes: ImportAttribute[309,321]
      key: Literal[309,313] value="0n" raw="\"0n\""
      value: Literal[315,321] value="json" raw="\"json\""
  body[6]: ImportDeclaration[325,379]
    specifiers: ImportDefaultSpecifier[332,337]
      local: Identifier[332,337] name="json7"
    source: Literal[343,353] value="./mod.js" raw="'./mod.js'"
    attributes: ImportAttribute[361,376]
      key: Literal[361,368] value="33333" raw="\"33333\""
      value: Literal[370,376] value="json" raw="\"json\""
  body[7]: ImportDeclaration[380,435]
    specifiers: ImportDefaultSpecifier[387,392]
      local: Identifier[387,392] name="json8"
    source: Literal[398,408] value="./mod.js" raw="'./mod.js'"
    attributes: ImportAttribute[416,432]
      key: Literal[416,424] value="33333n" raw="\"33333n\""
      value: Literal[426,432] value="json" raw="\"json\""
  body[8]: ImportDeclaration[436,491]
    specifiers: ImportDefaultSpecifier[443,448]
      local: Identifier[443,448] name="json9"
    source: Literal[454,464] value="./mod.js" raw="'./mod.js'"
    attributes: ImportAttribute[472,488]
      key: Literal[472,480] value="33333b" raw="\"33333b\""
      value: Literal[482,488] value="json" raw="\"json\""
  body[9]: ImportDeclaration[492,547]
    specifiers: ImportDefaultSpecifier[499,505]
      local: Identifier[499,505] name="json10"
    source: Literal[511,521] value="./mod.js" raw="'./mod.js'"
    attributes: ImportAttribute[529,544]
      key: Literal[529,536] value="03333" raw="\"03333\""
      value: Literal[538,544] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import json1 from "./mod.js" with { type: "json" };
import json2 from "./mod.js" with { foobar: "json" };
import json3 from "./mod.js" with { "type-foo": "json" };
import json4 from "./mod.js" with { "333foo": "json" };
import json5 from "./mod.js" with { "0": "json" };
import json6 from "./mod.js" with { "0n": "json" };
import json7 from "./mod.js" with { "33333": "json" };
import json8 from "./mod.js" with { "33333n": "json" };
import json9 from "./mod.js" with { "33333b": "json" };
import json10 from "./mod.js" with { "03333": "json" };
```

## prints {"mode":"minify"}: code

```
import json1 from"./mod.js"with{type:"json"};import json2 from"./mod.js"with{foobar:"json"};import json3 from"./mod.js"with{"type-foo":"json"};import json4 from"./mod.js"with{"333foo":"json"};import json5 from"./mod.js"with{"0":"json"};import json6 from"./mod.js"with{"0n":"json"};import json7 from"./mod.js"with{"33333":"json"};import json8 from"./mod.js"with{"33333n":"json"};import json9 from"./mod.js"with{"33333b":"json"};import json10 from"./mod.js"with{"03333":"json"};
```

## prints {"mode":"copy"}: code

```
import json1 from './mod.js' with { "type":"json" };
import json2 from './mod.js' with { "foobar":"json" };
import json3 from './mod.js' with { "type-foo" :"json" };
import json4 from './mod.js' with { "333foo" :"json" };
import json5 from './mod.js' with { "0" :"json" };
import json6 from './mod.js' with { "0n" :"json" };
import json7 from './mod.js' with { "33333" :"json" };
import json8 from './mod.js' with { "33333n" :"json" };
import json9 from './mod.js' with { "33333b" :"json" };
import json10 from './mod.js' with { "03333" :"json" };

```
