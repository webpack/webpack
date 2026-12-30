## tokenizes: tokens

```
import[0,6] string[7,20|8,19]="./test.json" comment[21,31|23,29|21,23]/* name[32,38] comment[39,49|41,47|39,41]/* {[51,52] name[53,57] :[57,58] string[59,65|60,64]="json" }[66,67] import[68,74] {[75,76] default[76,83] name[84,86] name[87,88] }[88,89] name[90,94] string[95,108|96,107]="./test.json" comment[109,119|111,117|109,111]/* name[120,126] comment[127,137|129,135|127,129]/* {[139,140] name[141,145] :[145,146] string[147,153|148,152]="json" }[154,155] export[157,163] {[164,165] default[165,172] name[173,175] name[176,177] }[177,178] name[179,183] string[184,197|185,196]="./test.json" comment[198,208|200,206|198,200]/* name[209,215] comment[216,226|218,224|216,218]/* {[228,229] name[230,234] :[234,235] string[236,242|237,241]="json" }[243,244] export[246,252] *[253,254] name[255,259] string[260,273|261,272]="./test.json" comment[274,284|276,282|274,276]/* name[285,291] comment[292,302|294,300|292,294]/* {[304,305] name[306,310] :[310,311] string[312,318|313,317]="json" }[319,320] end=321
```

## parses: tree

```
Program[0,321] sourceType="module"
  body[0]: ImportDeclaration[0,67]
    source: Literal[7,20] value="./test.json" raw="\"./test.json\""
    attributes: ImportAttribute[53,65]
      key: Identifier[53,57] name="type"
      value: Literal[59,65] value="json" raw="\"json\""
  body[1]: ImportDeclaration[68,155]
    specifiers: ImportSpecifier[76,88]
      imported: Identifier[76,83] name="default"
      local: Identifier[87,88] name="b"
    source: Literal[95,108] value="./test.json" raw="\"./test.json\""
    attributes: ImportAttribute[141,153]
      key: Identifier[141,145] name="type"
      value: Literal[147,153] value="json" raw="\"json\""
  body[2]: ExportNamedDeclaration[157,244]
    specifiers: ExportSpecifier[165,177]
      local: Identifier[165,172] name="default"
      exported: Identifier[176,177] name="e"
    source: Literal[184,197] value="./test.json" raw="\"./test.json\""
    attributes: ImportAttribute[230,242]
      key: Identifier[230,234] name="type"
      value: Literal[236,242] value="json" raw="\"json\""
  body[3]: ExportAllDeclaration[246,320]
    source: Literal[260,273] value="./test.json" raw="\"./test.json\""
    attributes: ImportAttribute[306,318]
      key: Identifier[306,310] name="type"
      value: Literal[312,318] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import "./test.json" assert { type: "json" };
import { default as b } from "./test.json" assert { type: "json" };

export { default as e } from "./test.json" assert { type: "json" };

export * from "./test.json" assert { type: "json" };
```

## prints {"mode":"minify"}: code

```
import"./test.json"assert{type:"json"};import{default as b}from"./test.json"assert{type:"json"};export{default as e}from"./test.json"assert{type:"json"};export*from"./test.json"assert{type:"json"};
```

## prints {"mode":"copy"}: code

```
import "./test.json" /* with */ assert /* with */  { type: "json" }
import {default as b} from "./test.json" /* with */ assert /* with */  { type: "json" }

export {default as e} from "./test.json" /* with */ assert /* with */  { type: "json" }

export * from "./test.json" /* with */ assert /* with */  { type: "json" }

```
