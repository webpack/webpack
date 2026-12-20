## tokenizes: tokens

```
export[9,15] {[16,17] string[18,24|19,23]="~123" name[25,27] name[28,32] }[33,34] name[35,39] string[40,51|41,50]="./mod0.js" ;[51,52] export[61,67] {[68,69] string[70,77|71,76]="ab cd" name[78,80] name[81,85] }[86,87] name[88,92] string[93,104|94,103]="./mod1.js" ;[104,105] export[114,120] {[121,122] string[123,139|124,138]="not identifier" name[140,142] name[143,147] }[148,149] name[150,154] string[155,166|156,165]="./mod2.js" ;[166,167] export[176,182] {[183,184] string[185,201|186,200]="-notidentifier" name[202,204] name[205,209] }[210,211] name[212,216] string[217,228|218,227]="./mod3.js" ;[228,229] export[238,244] {[245,246] string[247,263|248,262]="%notidentifier" name[264,266] name[267,271] }[272,273] name[274,278] string[279,290|280,289]="./mod4.js" ;[290,291] export[300,306] {[307,308] string[309,325|310,324]="@notidentifier" name[326,328] name[329,333] }[334,335] name[336,340] string[341,352|342,351]="./mod5.js" ;[352,353] export[362,368] {[369,370] string[371,387|372,386]=" notidentifier" name[388,390] name[391,395] }[396,397] name[398,402] string[403,414|404,413]="./mod6.js" ;[414,415] export[424,430] {[431,432] string[433,449|434,448]="notidentifier " name[450,452] name[453,457] }[458,459] name[460,464] string[465,476|466,475]="./mod7.js" ;[476,477] export[486,492] {[493,494] string[495,512|496,511]=" notidentifier " name[513,515] name[516,520] }[521,522] name[523,527] string[528,539|529,538]="./mod8.js" ;[539,540] end=540
```

## parses: tree

```
Program[0,540] sourceType="module"
  body[0]: ExportNamedDeclaration[9,52]
    specifiers: ExportSpecifier[18,32]
      local: Literal[18,24] value="~123" raw="\"~123\""
      exported: Identifier[28,32] name="foo0"
    source: Literal[40,51] value="./mod0.js" raw="'./mod0.js'"
  body[1]: ExportNamedDeclaration[61,105]
    specifiers: ExportSpecifier[70,85]
      local: Literal[70,77] value="ab cd" raw="\"ab cd\""
      exported: Identifier[81,85] name="foo1"
    source: Literal[93,104] value="./mod1.js" raw="'./mod1.js'"
  body[2]: ExportNamedDeclaration[114,167]
    specifiers: ExportSpecifier[123,147]
      local: Literal[123,139] value="not identifier" raw="\"not identifier\""
      exported: Identifier[143,147] name="foo2"
    source: Literal[155,166] value="./mod2.js" raw="'./mod2.js'"
  body[3]: ExportNamedDeclaration[176,229]
    specifiers: ExportSpecifier[185,209]
      local: Literal[185,201] value="-notidentifier" raw="\"-notidentifier\""
      exported: Identifier[205,209] name="foo3"
    source: Literal[217,228] value="./mod3.js" raw="'./mod3.js'"
  body[4]: ExportNamedDeclaration[238,291]
    specifiers: ExportSpecifier[247,271]
      local: Literal[247,263] value="%notidentifier" raw="\"%notidentifier\""
      exported: Identifier[267,271] name="foo4"
    source: Literal[279,290] value="./mod4.js" raw="'./mod4.js'"
  body[5]: ExportNamedDeclaration[300,353]
    specifiers: ExportSpecifier[309,333]
      local: Literal[309,325] value="@notidentifier" raw="\"@notidentifier\""
      exported: Identifier[329,333] name="foo5"
    source: Literal[341,352] value="./mod5.js" raw="'./mod5.js'"
  body[6]: ExportNamedDeclaration[362,415]
    specifiers: ExportSpecifier[371,395]
      local: Literal[371,387] value=" notidentifier" raw="\" notidentifier\""
      exported: Identifier[391,395] name="foo6"
    source: Literal[403,414] value="./mod6.js" raw="'./mod6.js'"
  body[7]: ExportNamedDeclaration[424,477]
    specifiers: ExportSpecifier[433,457]
      local: Literal[433,449] value="notidentifier " raw="\"notidentifier \""
      exported: Identifier[453,457] name="foo7"
    source: Literal[465,476] value="./mod7.js" raw="'./mod7.js'"
  body[8]: ExportNamedDeclaration[486,540]
    specifiers: ExportSpecifier[495,520]
      local: Literal[495,512] value=" notidentifier " raw="\" notidentifier \""
      exported: Identifier[516,520] name="foo8"
    source: Literal[528,539] value="./mod8.js" raw="'./mod8.js'"
```

## prints {"mode":"beautify"}: code

```
export { "~123" as foo0 } from "./mod0.js";
export { "ab cd" as foo1 } from "./mod1.js";
export { "not identifier" as foo2 } from "./mod2.js";
export { "-notidentifier" as foo3 } from "./mod3.js";
export { "%notidentifier" as foo4 } from "./mod4.js";
export { "@notidentifier" as foo5 } from "./mod5.js";
export { " notidentifier" as foo6 } from "./mod6.js";
export { "notidentifier " as foo7 } from "./mod7.js";
export { " notidentifier " as foo8 } from "./mod8.js";
```

## prints {"mode":"minify"}: code

```
export{"~123"as foo0}from"./mod0.js";export{"ab cd"as foo1}from"./mod1.js";export{"not identifier"as foo2}from"./mod2.js";export{"-notidentifier"as foo3}from"./mod3.js";export{"%notidentifier"as foo4}from"./mod4.js";export{"@notidentifier"as foo5}from"./mod5.js";export{" notidentifier"as foo6}from"./mod6.js";export{"notidentifier "as foo7}from"./mod7.js";export{" notidentifier "as foo8}from"./mod8.js";
```

## prints {"mode":"copy"}: code

```

        export { "~123" as foo0 } from './mod0.js';
        export { "ab cd" as foo1 } from './mod1.js';
        export { "not identifier" as foo2 } from './mod2.js';
        export { "-notidentifier" as foo3 } from './mod3.js';
        export { "%notidentifier" as foo4 } from './mod4.js';
        export { "@notidentifier" as foo5 } from './mod5.js';
        export { " notidentifier" as foo6 } from './mod6.js';
        export { "notidentifier " as foo7 } from './mod7.js';
        export { " notidentifier " as foo8 } from './mod8.js';
```
