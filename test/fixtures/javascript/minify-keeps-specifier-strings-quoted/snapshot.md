## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] new[15,18] name[19,25] ([25,26] new[26,29] name[30,33] ([33,34] string[34,47|35,46]="./worker.js" ,[47,48] import[49,55] .[55,56] name[56,60] .[60,61] name[61,64] )[64,65] )[65,66] ;[66,67] const[68,73] name[74,80] =[81,82] new[83,86] name[87,99] ([99,100] new[100,103] name[104,107] ([107,108] string[108,121|109,120]="./shared.js" ,[121,122] import[123,129] .[129,130] name[130,134] .[134,135] name[135,138] )[138,139] )[139,140] ;[140,141] name[142,151] .[151,152] name[152,165] .[165,166] name[166,174] ([174,175] new[175,178] name[179,182] ([182,183] string[183,204|184,203]="./service-worker.js" ,[204,205] import[206,212] .[212,213] name[213,217] .[217,218] name[218,221] )[221,222] )[222,223] ;[223,224] name[225,238] ([238,239] string[239,253|240,252]="./classic.js" )[253,254] ;[254,255] const[256,261] name[262,266] =[267,268] import[269,275] ([275,276] string[276,287|277,286]="./lazy.js" )[287,288] ;[288,289] const[290,295] name[296,304] =[305,306] import[307,313] .[313,314] name[314,318] .[318,319] name[319,326] ([326,327] string[327,342|328,341]="./resolved.js" )[342,343] ;[343,344] const[345,350] name[351,359] =[360,361] name[362,369] ([369,370] string[370,385|371,384]="./required.js" )[385,386] ;[386,387] const[388,393] name[394,398] =[399,400] name[401,408] .[408,409] name[409,416] ([416,417] string[417,428|418,427]="./path.js" )[428,429] ;[429,430] const[431,436] name[437,442] =[443,444] string[445,452|446,451]="label" ;[452,453] name[454,461] .[461,462] name[462,465] ([465,466] name[466,472] ,[472,473] name[474,480] ,[480,481] name[482,486] ,[486,487] name[488,496] ,[496,497] name[498,506] ,[506,507] name[508,512] ,[512,513] name[514,519] )[519,520] ;[520,521] export[522,528] {[529,530] name[531,541] }[542,543] name[544,548] string[549,566|550,565]="./reexported.js" ;[566,567] end=568
```

## parses: tree

```
Program[0,568] sourceType="module"
  body[0]: VariableDeclaration[0,67] kind="const"
    declarations: VariableDeclarator[6,66]
      id: Identifier[6,12] name="worker"
      init: NewExpression[15,66]
        callee: Identifier[19,25] name="Worker"
        arguments: NewExpression[26,65]
          callee: Identifier[30,33] name="URL"
          arguments[0]: Literal[34,47] value="./worker.js" raw="\"./worker.js\""
          arguments[1]: MemberExpression[49,64]
            object: MetaProperty[49,60]
              meta: Identifier[49,55] name="import"
              property: Identifier[56,60] name="meta"
            property: Identifier[61,64] name="url"
  body[1]: VariableDeclaration[68,141] kind="const"
    declarations: VariableDeclarator[74,140]
      id: Identifier[74,80] name="shared"
      init: NewExpression[83,140]
        callee: Identifier[87,99] name="SharedWorker"
        arguments: NewExpression[100,139]
          callee: Identifier[104,107] name="URL"
          arguments[0]: Literal[108,121] value="./shared.js" raw="\"./shared.js\""
          arguments[1]: MemberExpression[123,138]
            object: MetaProperty[123,134]
              meta: Identifier[123,129] name="import"
              property: Identifier[130,134] name="meta"
            property: Identifier[135,138] name="url"
  body[2]: ExpressionStatement[142,224]
    expression: CallExpression[142,223]
      callee: MemberExpression[142,174]
        object: MemberExpression[142,165]
          object: Identifier[142,151] name="navigator"
          property: Identifier[152,165] name="serviceWorker"
        property: Identifier[166,174] name="register"
      arguments: NewExpression[175,222]
        callee: Identifier[179,182] name="URL"
        arguments[0]: Literal[183,204] value="./service-worker.js" raw="\"./service-worker.js\""
        arguments[1]: MemberExpression[206,221]
          object: MetaProperty[206,217]
            meta: Identifier[206,212] name="import"
            property: Identifier[213,217] name="meta"
          property: Identifier[218,221] name="url"
  body[3]: ExpressionStatement[225,255]
    expression: CallExpression[225,254]
      callee: Identifier[225,238] name="importScripts"
      arguments: Literal[239,253] value="./classic.js" raw="\"./classic.js\""
  body[4]: VariableDeclaration[256,289] kind="const"
    declarations: VariableDeclarator[262,288]
      id: Identifier[262,266] name="lazy"
      init: ImportExpression[269,288]
        source: Literal[276,287] value="./lazy.js" raw="\"./lazy.js\""
  body[5]: VariableDeclaration[290,344] kind="const"
    declarations: VariableDeclarator[296,343]
      id: Identifier[296,304] name="resolved"
      init: CallExpression[307,343]
        callee: MemberExpression[307,326]
          object: MetaProperty[307,318]
            meta: Identifier[307,313] name="import"
            property: Identifier[314,318] name="meta"
          property: Identifier[319,326] name="resolve"
        arguments: Literal[327,342] value="./resolved.js" raw="\"./resolved.js\""
  body[6]: VariableDeclaration[345,387] kind="const"
    declarations: VariableDeclarator[351,386]
      id: Identifier[351,359] name="required"
      init: CallExpression[362,386]
        callee: Identifier[362,369] name="require"
        arguments: Literal[370,385] value="./required.js" raw="\"./required.js\""
  body[7]: VariableDeclaration[388,430] kind="const"
    declarations: VariableDeclarator[394,429]
      id: Identifier[394,398] name="path"
      init: CallExpression[401,429]
        callee: MemberExpression[401,416]
          object: Identifier[401,408] name="require"
          property: Identifier[409,416] name="resolve"
        arguments: Literal[417,428] value="./path.js" raw="\"./path.js\""
  body[8]: VariableDeclaration[431,453] kind="const"
    declarations: VariableDeclarator[437,452]
      id: Identifier[437,442] name="label"
      init: Literal[445,452] value="label" raw="\"label\""
  body[9]: ExpressionStatement[454,521]
    expression: CallExpression[454,520]
      callee: MemberExpression[454,465]
        object: Identifier[454,461] name="console"
        property: Identifier[462,465] name="log"
      arguments[0]: Identifier[466,472] name="worker"
      arguments[1]: Identifier[474,480] name="shared"
      arguments[2]: Identifier[482,486] name="lazy"
      arguments[3]: Identifier[488,496] name="resolved"
      arguments[4]: Identifier[498,506] name="required"
      arguments[5]: Identifier[508,512] name="path"
      arguments[6]: Identifier[514,519] name="label"
  body[10]: ExportNamedDeclaration[522,567]
    specifiers: ExportSpecifier[531,541]
      local: Identifier[531,541] name="reexported"
      exported: Identifier[531,541] name="reexported"
    source: Literal[549,566] value="./reexported.js" raw="\"./reexported.js\""
```

## prints {"mode":"beautify"}: code

```
const worker = new Worker(new URL("./worker.js", import.meta.url));
const shared = new SharedWorker(new URL("./shared.js", import.meta.url));
navigator.serviceWorker.register(
  new URL("./service-worker.js", import.meta.url)
);
importScripts("./classic.js");
const lazy = import("./lazy.js");
const resolved = import.meta.resolve("./resolved.js");
const required = require("./required.js");
const path = require.resolve("./path.js");
const label = "label";
console.log(worker, shared, lazy, resolved, required, path, label);
export { reexported } from "./reexported.js";
```

## prints {"mode":"minify"}: code

```
const worker=new Worker(new URL("./worker.js",import.meta.url));const shared=new SharedWorker(new URL("./shared.js",import.meta.url));navigator.serviceWorker.register(new URL("./service-worker.js",import.meta.url));importScripts("./classic.js");const lazy=import("./lazy.js");const resolved=import.meta.resolve("./resolved.js");const required=require("./required.js");const path=require.resolve("./path.js");const label="label";console.log(worker,shared,lazy,resolved,required,path,label);export{reexported}from"./reexported.js";
```

## prints {"mode":"minify","compress":{},"ecma":2020,"module":true,"mangle":false}: code

```
let worker=new Worker(new URL("./worker.js",import.meta.url)),shared=new SharedWorker(new URL("./shared.js",import.meta.url));navigator.serviceWorker.register(new URL("./service-worker.js",import.meta.url)),importScripts("./classic.js");let lazy=import("./lazy.js"),resolved=import.meta.resolve("./resolved.js"),required=require("./required.js"),path=require.resolve("./path.js");console.log(worker,shared,lazy,resolved,required,path,`label`);export{reexported}from"./reexported.js";
```

## prints {"mode":"copy"}: code

```
const worker = new Worker(new URL("./worker.js", import.meta.url));
const shared = new SharedWorker(new URL("./shared.js", import.meta.url));
navigator.serviceWorker.register(new URL("./service-worker.js", import.meta.url));
importScripts("./classic.js");
const lazy = import("./lazy.js");
const resolved = import.meta.resolve("./resolved.js");
const required = require("./required.js");
const path = require.resolve("./path.js");
const label = "label";
console.log(worker, shared, lazy, resolved, required, path, label);
export { reexported } from "./reexported.js";

```
