## tokenizes: tokens

```
export[9,15] {[16,17] name[18,22] name[23,25] string[26,32|27,31]="~123" }[33,34] name[35,39] string[40,51|41,50]="./mod0.js" ;[51,52] export[61,67] {[68,69] name[70,74] name[75,77] string[78,85|79,84]="ab cd" }[86,87] name[88,92] string[93,104|94,103]="./mod1.js" ;[104,105] export[114,120] {[121,122] name[123,127] name[128,130] string[131,147|132,146]="not identifier" }[148,149] name[150,154] string[155,166|156,165]="./mod2.js" ;[166,167] export[176,182] {[183,184] name[185,189] name[190,192] string[193,209|194,208]="-notidentifier" }[210,211] name[212,216] string[217,228|218,227]="./mod3.js" ;[228,229] export[238,244] {[245,246] name[247,251] name[252,254] string[255,271|256,270]="%notidentifier" }[272,273] name[274,278] string[279,290|280,289]="./mod4.js" ;[290,291] export[300,306] {[307,308] name[309,313] name[314,316] string[317,333|318,332]="@notidentifier" }[334,335] name[336,340] string[341,352|342,351]="./mod5.js" ;[352,353] export[362,368] {[369,370] name[371,375] name[376,378] string[379,395|380,394]=" notidentifier" }[396,397] name[398,402] string[403,414|404,413]="./mod6.js" ;[414,415] export[424,430] {[431,432] name[433,437] name[438,440] string[441,457|442,456]="notidentifier " }[458,459] name[460,464] string[465,476|466,475]="./mod7.js" ;[476,477] export[486,492] {[493,494] name[495,499] name[500,502] string[503,520|504,519]=" notidentifier " }[521,522] name[523,527] string[528,539|529,538]="./mod8.js" ;[539,540] end=540
```

## parses: tree

```
Program[0,540] sourceType="module"
  body[0]: ExportNamedDeclaration[9,52]
    specifiers: ExportSpecifier[18,32]
      local: Identifier[18,22] name="foo0"
      exported: Literal[26,32] value="~123" raw="\"~123\""
    source: Literal[40,51] value="./mod0.js" raw="'./mod0.js'"
  body[1]: ExportNamedDeclaration[61,105]
    specifiers: ExportSpecifier[70,85]
      local: Identifier[70,74] name="foo1"
      exported: Literal[78,85] value="ab cd" raw="\"ab cd\""
    source: Literal[93,104] value="./mod1.js" raw="'./mod1.js'"
  body[2]: ExportNamedDeclaration[114,167]
    specifiers: ExportSpecifier[123,147]
      local: Identifier[123,127] name="foo2"
      exported: Literal[131,147] value="not identifier" raw="\"not identifier\""
    source: Literal[155,166] value="./mod2.js" raw="'./mod2.js'"
  body[3]: ExportNamedDeclaration[176,229]
    specifiers: ExportSpecifier[185,209]
      local: Identifier[185,189] name="foo3"
      exported: Literal[193,209] value="-notidentifier" raw="\"-notidentifier\""
    source: Literal[217,228] value="./mod3.js" raw="'./mod3.js'"
  body[4]: ExportNamedDeclaration[238,291]
    specifiers: ExportSpecifier[247,271]
      local: Identifier[247,251] name="foo4"
      exported: Literal[255,271] value="%notidentifier" raw="\"%notidentifier\""
    source: Literal[279,290] value="./mod4.js" raw="'./mod4.js'"
  body[5]: ExportNamedDeclaration[300,353]
    specifiers: ExportSpecifier[309,333]
      local: Identifier[309,313] name="foo5"
      exported: Literal[317,333] value="@notidentifier" raw="\"@notidentifier\""
    source: Literal[341,352] value="./mod5.js" raw="'./mod5.js'"
  body[6]: ExportNamedDeclaration[362,415]
    specifiers: ExportSpecifier[371,395]
      local: Identifier[371,375] name="foo6"
      exported: Literal[379,395] value=" notidentifier" raw="\" notidentifier\""
    source: Literal[403,414] value="./mod6.js" raw="'./mod6.js'"
  body[7]: ExportNamedDeclaration[424,477]
    specifiers: ExportSpecifier[433,457]
      local: Identifier[433,437] name="foo7"
      exported: Literal[441,457] value="notidentifier " raw="\"notidentifier \""
    source: Literal[465,476] value="./mod7.js" raw="'./mod7.js'"
  body[8]: ExportNamedDeclaration[486,540]
    specifiers: ExportSpecifier[495,520]
      local: Identifier[495,499] name="foo8"
      exported: Literal[503,520] value=" notidentifier " raw="\" notidentifier \""
    source: Literal[528,539] value="./mod8.js" raw="'./mod8.js'"
```

## prints {"mode":"beautify"}: code

```
export { foo0 as "~123" } from "./mod0.js";
export { foo1 as "ab cd" } from "./mod1.js";
export { foo2 as "not identifier" } from "./mod2.js";
export { foo3 as "-notidentifier" } from "./mod3.js";
export { foo4 as "%notidentifier" } from "./mod4.js";
export { foo5 as "@notidentifier" } from "./mod5.js";
export { foo6 as " notidentifier" } from "./mod6.js";
export { foo7 as "notidentifier " } from "./mod7.js";
export { foo8 as " notidentifier " } from "./mod8.js";
```

## prints {"mode":"minify"}: code

```
export{foo0 as"~123"}from"./mod0.js";export{foo1 as"ab cd"}from"./mod1.js";export{foo2 as"not identifier"}from"./mod2.js";export{foo3 as"-notidentifier"}from"./mod3.js";export{foo4 as"%notidentifier"}from"./mod4.js";export{foo5 as"@notidentifier"}from"./mod5.js";export{foo6 as" notidentifier"}from"./mod6.js";export{foo7 as"notidentifier "}from"./mod7.js";export{foo8 as" notidentifier "}from"./mod8.js";
```

## prints {"mode":"copy"}: code

```

        export { foo0 as "~123" } from './mod0.js';
        export { foo1 as "ab cd" } from './mod1.js';
        export { foo2 as "not identifier" } from './mod2.js';
        export { foo3 as "-notidentifier" } from './mod3.js';
        export { foo4 as "%notidentifier" } from './mod4.js';
        export { foo5 as "@notidentifier" } from './mod5.js';
        export { foo6 as " notidentifier" } from './mod6.js';
        export { foo7 as "notidentifier " } from './mod7.js';
        export { foo8 as " notidentifier " } from './mod8.js';
```
