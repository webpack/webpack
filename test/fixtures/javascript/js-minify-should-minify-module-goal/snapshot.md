## tokenizes: tokens

```
comment[1,24|3,22|1,3]/* import[25,31] {[32,33] name[34,42] }[43,44] name[45,49] string[50,68|51,67]="node:fs/promises" ;[68,69] export[70,76] name[77,82] function[83,91] name[92,96] ([96,97] name[97,101] )[101,102] {[103,104] name[106,109] name[110,114] =[115,116] name[117,122] name[123,131] ([131,132] name[132,136] ,[136,137] string[138,144|139,143]="utf8" )[144,145] ;[145,146] return[148,154] name[155,159] .[159,160] name[160,166] </>/<=/>=[167,168] num[169,170] ?[171,172] name[173,177] :[178,179] null[180,184] ;[184,185] }[186,187] end=188
```

## parses: tree

```
Program[0,188] sourceType="module"
  body[0]: ImportDeclaration[25,69]
    specifiers: ImportSpecifier[34,42]
      imported: Identifier[34,42] name="readFile"
      local: Identifier[34,42] name="readFile"
    source: Literal[50,68] value="node:fs/promises" raw="\"node:fs/promises\""
  body[1]: ExportNamedDeclaration[70,187]
    declaration: FunctionDeclaration[77,187] async
      id: Identifier[92,96] name="read"
      params: Identifier[97,101] name="path"
      body: BlockStatement[103,187]
        body[0]: VariableDeclaration[106,146] kind="let"
          declarations: VariableDeclarator[110,145]
            id: Identifier[110,114] name="text"
            init: AwaitExpression[117,145]
              argument: CallExpression[123,145]
                callee: Identifier[123,131] name="readFile"
                arguments[0]: Identifier[132,136] name="path"
                arguments[1]: Literal[138,144] value="utf8" raw="\"utf8\""
        body[1]: ReturnStatement[148,185]
          argument: ConditionalExpression[155,184]
            test: BinaryExpression[155,170] operator=">"
              left: MemberExpression[155,166]
                object: Identifier[155,159] name="text"
                property: Identifier[160,166] name="length"
              right: Literal[169,170] value=0 raw="0"
            consequent: Identifier[173,177] name="text"
            alternate: Literal[180,184] raw="null"
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
import{readFile}from"node:fs/promises";export async function read(path){let text=await readFile(path,"utf8");return text.length>0?text:null}
```

## prints {"print":"jsMinify","as":"module","minimizer":{"extractComments":true,"asset":"module.mjs"}}: code

```
import{readFile as t}from"node:fs/promises";export async function read(e){let r=await t(e,"utf8");return r.length>0?r:null}
```

## prints {"print":"jsMinify","as":"module","minimizer":{"extractComments":true,"asset":"module.mjs"}}: minimizer

```
{"extractedComments":["/*! @preserve banner */"]}
```

## prints {"print":"jsMinify","as":"module","minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"module.mjs"}}: code

```
import{readFile as t}from"node:fs/promises";export async function read(e){let r=await t(e,"utf8");return r.length>0?r:null}
```

## prints {"print":"jsMinify","as":"module","minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"module.mjs"}}: minimizer

```
{"map":{"version":3,"file":"module.mjs","sources":["module.mjs"],"sourcesContent":["\n/*! @preserve banner */\nimport { readFile } from \"node:fs/promises\";\nexport async function read(path) {\n\tlet text = await readFile(path, \"utf8\");\n\treturn text.length > 0 ? text : null;\n}\n"],"names":["readFile","read","path","text"],"mappings":"AAEA,OAAS,YAAAA,MAAgB,mBACzB,OAAO,eAAeC,KAAKC,GAC1B,IAAIC,EAAO,MAAMH,EAASE,EAAM,QAChC,OAAOC,SAAc,EAAIA,EAAO"},"extractedComments":["/*! @preserve banner */"]}
```

## prints {"print":"jsMinify","module":true,"minimizer":{"extractComments":true,"asset":"module.mjs"}}: code

```
import{readFile as t}from"node:fs/promises";export async function read(e){let r=await t(e,"utf8");return r.length>0?r:null}
```

## prints {"print":"jsMinify","module":true,"minimizer":{"extractComments":true,"asset":"module.mjs"}}: minimizer

```
{"extractedComments":["/*! @preserve banner */"]}
```

## prints {"print":"jsMinify","module":true,"minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"module.mjs"}}: code

```
import{readFile as t}from"node:fs/promises";export async function read(e){let r=await t(e,"utf8");return r.length>0?r:null}
```

## prints {"print":"jsMinify","module":true,"minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"module.mjs"}}: minimizer

```
{"map":{"version":3,"file":"module.mjs","sources":["module.mjs"],"sourcesContent":["\n/*! @preserve banner */\nimport { readFile } from \"node:fs/promises\";\nexport async function read(path) {\n\tlet text = await readFile(path, \"utf8\");\n\treturn text.length > 0 ? text : null;\n}\n"],"names":["readFile","read","path","text"],"mappings":"AAEA,OAAS,YAAAA,MAAgB,mBACzB,OAAO,eAAeC,KAAKC,GAC1B,IAAIC,EAAO,MAAMH,EAASE,EAAM,QAChC,OAAOC,SAAc,EAAIA,EAAO"},"extractedComments":["/*! @preserve banner */"]}
```
