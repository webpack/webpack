## tokenizes: tokens

```
import[0,6] name[7,11] name[12,16] string[17,29|18,28]="./entry.js" ;[29,30] export[31,37] {[38,39] name[40,44] name[45,47] string[48,56|49,55]="public" }[57,58] ;[58,59] export[60,66] *[67,68] name[69,73] string[74,85|75,84]="./more.js" ;[85,86] name[87,94] .[94,95] name[95,98] ([98,99] string[99,106|100,105]="value" )[106,107] ;[107,108] name[109,116] ([116,117] string[117,122|118,121]="pkg" )[122,123] ;[123,124] name[125,132] .[132,133] name[133,140] ([140,141] string[141,146|142,145]="pkg" )[146,147] ;[147,148] import[149,155] .[155,156] name[156,160] .[160,161] name[161,168] ([168,169] string[169,174|170,173]="pkg" )[174,175] ;[175,176] new[177,180] name[181,184] ([184,185] string[185,194|186,193]="./asset" ,[194,195] import[196,202] .[202,203] name[203,207] .[207,208] name[208,211] )[211,212] ;[212,213] new[214,217] name[218,224] ([224,225] string[225,238|226,237]="./worker.js" )[238,239] ;[239,240] import[241,247] ([247,248] comment[248,279|250,277|248,250]/* string[280,294|281,293]="./chunk.json" ,[294,295] {[296,297] with[298,302] :[302,303] {[304,305] name[306,310] :[310,311] string[312,318|313,317]="json" }[319,320] }[321,322] )[322,323] ;[323,324] end=325
```

## parses: tree

```
Program[0,325] sourceType="module"
  body[0]: ImportDeclaration[0,30]
    specifiers: ImportDefaultSpecifier[7,11]
      local: Identifier[7,11] name="item"
    source: Literal[17,29] value="./entry.js" raw="\"./entry.js\""
  body[1]: ExportNamedDeclaration[31,59]
    specifiers: ExportSpecifier[40,56]
      local: Identifier[40,44] name="item"
      exported: Literal[48,56] value="public" raw="\"public\""
  body[2]: ExportAllDeclaration[60,86]
    source: Literal[74,85] value="./more.js" raw="\"./more.js\""
  body[3]: ExpressionStatement[87,108]
    expression: CallExpression[87,107]
      callee: MemberExpression[87,98]
        object: Identifier[87,94] name="console"
        property: Identifier[95,98] name="log"
      arguments: Literal[99,106] value="value" raw="\"value\""
  body[4]: ExpressionStatement[109,124]
    expression: CallExpression[109,123]
      callee: Identifier[109,116] name="require"
      arguments: Literal[117,122] value="pkg" raw="\"pkg\""
  body[5]: ExpressionStatement[125,148]
    expression: CallExpression[125,147]
      callee: MemberExpression[125,140]
        object: Identifier[125,132] name="require"
        property: Identifier[133,140] name="resolve"
      arguments: Literal[141,146] value="pkg" raw="\"pkg\""
  body[6]: ExpressionStatement[149,176]
    expression: CallExpression[149,175]
      callee: MemberExpression[149,168]
        object: MetaProperty[149,160]
          meta: Identifier[149,155] name="import"
          property: Identifier[156,160] name="meta"
        property: Identifier[161,168] name="resolve"
      arguments: Literal[169,174] value="pkg" raw="\"pkg\""
  body[7]: ExpressionStatement[177,213]
    expression: NewExpression[177,212]
      callee: Identifier[181,184] name="URL"
      arguments[0]: Literal[185,194] value="./asset" raw="\"./asset\""
      arguments[1]: MemberExpression[196,211]
        object: MetaProperty[196,207]
          meta: Identifier[196,202] name="import"
          property: Identifier[203,207] name="meta"
        property: Identifier[208,211] name="url"
  body[8]: ExpressionStatement[214,240]
    expression: NewExpression[214,239]
      callee: Identifier[218,224] name="Worker"
      arguments: Literal[225,238] value="./worker.js" raw="\"./worker.js\""
  body[9]: ExpressionStatement[241,324]
    expression: ImportExpression[241,323]
      source: Literal[280,294] value="./chunk.json" raw="\"./chunk.json\""
      options: ObjectExpression[296,322]
        properties: Property[298,320] kind="init"
          key: Identifier[298,302] name="with"
          value: ObjectExpression[304,320]
            properties: Property[306,318] kind="init"
              key: Identifier[306,310] name="type"
              value: Literal[312,318] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import item from "./entry.js";
export { item as "public" };
export * from "./more.js";
console.log("value");
require("pkg");
require.resolve("pkg");
import.meta.resolve("pkg");
new URL("./asset", import.meta.url);
new Worker("./worker.js");
import("./chunk.json", { with: { type: "json" } });
```

## prints {"mode":"minify"}: code

```
import item from"./entry.js";export{item as"public"};export*from"./more.js";console.log("value");require("pkg");require.resolve("pkg");import.meta.resolve("pkg");new URL("./asset",import.meta.url);new Worker("./worker.js");import("./chunk.json",{with:{type:"json"}});
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true,"ecma":2020,"format":{"comments":"all"}}: code

```
export{default as"public"}from"./entry.js";export*from"./more.js";console.log(`value`),require("pkg"),require.resolve("pkg"),import.meta.resolve("pkg"),new URL("./asset",import.meta.url),new Worker("./worker.js"),import(/* webpackChunkName: "chunk" */"./chunk.json",{with:{type:`json`}});
```

## prints {"mode":"copy"}: code

```
import item from "./entry.js";
export { item as "public" };
export * from "./more.js";
console.log("value");
require("pkg");
require.resolve("pkg");
import.meta.resolve("pkg");
new URL("./asset", import.meta.url);
new Worker("./worker.js");
import(/* webpackChunkName: "chunk" */ "./chunk.json", { with: { type: "json" } });

```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true,"ecma":2020,"format":{"comments":"all","ecma":2020}}: code

```
export{default as"public"}from"./entry.js";export*from"./more.js";console.log(`value`),require("pkg"),require.resolve("pkg"),import.meta.resolve("pkg"),new URL("./asset",import.meta.url),new Worker("./worker.js"),import(/* webpackChunkName: "chunk" */"./chunk.json",{with:{type:`json`}});
```
