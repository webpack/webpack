## tokenizes: tokens

```
import[0,6] name[7,11] name[12,16] string[17,30|18,29]="./data.json" name[31,37] {[38,39] name[40,44] :[44,45] string[46,52|47,51]="json" }[53,54] ;[54,55] import[56,62] name[63,68] name[69,73] string[74,88|75,87]="./fresh.json" with[89,93] {[94,95] name[96,100] :[100,101] string[102,108|103,107]="json" }[109,110] ;[110,111] export[112,118] *[119,120] name[121,125] string[126,139|127,138]="./more.json" name[140,146] {[147,148] name[149,153] :[153,154] string[155,161|156,160]="json" }[162,163] ;[163,164] export[165,171] {[172,173] name[174,178] }[179,180] name[181,185] string[186,200|187,199]="./named.json" name[201,207] {[208,209] name[210,214] :[214,215] string[216,222|217,221]="json" }[223,224] ;[224,225] name[226,233] .[233,234] name[234,237] ([237,238] name[238,242] ,[242,243] name[244,249] )[249,250] ;[250,251] end=252
```

## parses: tree

```
Program[0,252] sourceType="module"
  body[0]: ImportDeclaration[0,55]
    specifiers: ImportDefaultSpecifier[7,11]
      local: Identifier[7,11] name="data"
    source: Literal[17,30] value="./data.json" raw="\"./data.json\""
    attributes: ImportAttribute[40,52]
      key: Identifier[40,44] name="type"
      value: Literal[46,52] value="json" raw="\"json\""
  body[1]: ImportDeclaration[56,111]
    specifiers: ImportDefaultSpecifier[63,68]
      local: Identifier[63,68] name="fresh"
    source: Literal[74,88] value="./fresh.json" raw="\"./fresh.json\""
    attributes: ImportAttribute[96,108]
      key: Identifier[96,100] name="type"
      value: Literal[102,108] value="json" raw="\"json\""
  body[2]: ExportAllDeclaration[112,164]
    source: Literal[126,139] value="./more.json" raw="\"./more.json\""
    attributes: ImportAttribute[149,161]
      key: Identifier[149,153] name="type"
      value: Literal[155,161] value="json" raw="\"json\""
  body[3]: ExportNamedDeclaration[165,225]
    specifiers: ExportSpecifier[174,178]
      local: Identifier[174,178] name="name"
      exported: Identifier[174,178] name="name"
    source: Literal[186,200] value="./named.json" raw="\"./named.json\""
    attributes: ImportAttribute[210,222]
      key: Identifier[210,214] name="type"
      value: Literal[216,222] value="json" raw="\"json\""
  body[4]: ExpressionStatement[226,251]
    expression: CallExpression[226,250]
      callee: MemberExpression[226,237]
        object: Identifier[226,233] name="console"
        property: Identifier[234,237] name="log"
      arguments[0]: Identifier[238,242] name="data"
      arguments[1]: Identifier[244,249] name="fresh"
```

## prints {"mode":"beautify"}: code

```
import data from "./data.json" assert { type: "json" };
import fresh from "./fresh.json" with { type: "json" };
export * from "./more.json" assert { type: "json" };
export { name } from "./named.json" assert { type: "json" };
console.log(data, fresh);
```

## prints {"mode":"minify"}: code

```
import data from"./data.json"assert{type:"json"};import fresh from"./fresh.json"with{type:"json"};export*from"./more.json"assert{type:"json"};export{name}from"./named.json"assert{type:"json"};console.log(data,fresh);
```

## prints {"mode":"minify","compress":{},"ecma":2020,"module":true,"mangle":false}: code

```
import data from"./data.json"assert{type:"json"};import fresh from"./fresh.json"with{type:"json"};export*from"./more.json"assert{type:"json"};export{name}from"./named.json"assert{type:"json"};console.log(data,fresh);
```

## prints {"mode":"copy"}: code

```
import data from "./data.json" assert { type: "json" };
import fresh from "./fresh.json" with { type: "json" };
export * from "./more.json" assert { type: "json" };
export { name } from "./named.json" assert { type: "json" };
console.log(data, fresh);

```
