## tokenizes: tokens

```
import[7,13] name[14,18] name[19,23] string[24,36|25,35]="./foo.json" with[37,41] {[42,43] name[44,48] :[48,49] string[50,56|51,55]="json" }[57,58] ;[58,59] import[66,72] ([72,73] string[73,83|74,82]="foo.json" ,[84,85] {[86,87] with[88,92] :[92,93] {[94,95] name[96,100] :[100,101] string[102,108|103,107]="json" }[109,110] }[111,112] )[112,113] ;[113,114] import[122,128] name[129,133] name[134,138] string[139,147|140,146]="./asdf" with[154,158] {[159,160] name[161,165] :[165,166] string[167,173|168,172]="json" }[174,175] export[182,188] var[189,192] name[193,194] =[195,196] num[197,198] ;[198,199] end=204
```

## parses: tree

```
Program[0,204] sourceType="module"
  body[0]: ImportDeclaration[7,59]
    specifiers: ImportDefaultSpecifier[14,18]
      local: Identifier[14,18] name="json"
    source: Literal[24,36] value="./foo.json" raw="\"./foo.json\""
    attributes: ImportAttribute[44,56]
      key: Identifier[44,48] name="type"
      value: Literal[50,56] value="json" raw="\"json\""
  body[1]: ExpressionStatement[66,114]
    expression: ImportExpression[66,113]
      source: Literal[73,83] value="foo.json" raw="\"foo.json\""
      options: ObjectExpression[86,112]
        properties: Property[88,110] kind="init"
          key: Identifier[88,92] name="with"
          value: ObjectExpression[94,110]
            properties: Property[96,108] kind="init"
              key: Identifier[96,100] name="type"
              value: Literal[102,108] value="json" raw="\"json\""
  body[2]: ImportDeclaration[122,175]
    specifiers: ImportDefaultSpecifier[129,133]
      local: Identifier[129,133] name="test"
    source: Literal[139,147] value="./asdf" raw="'./asdf'"
    attributes: ImportAttribute[161,173]
      key: Identifier[161,165] name="type"
      value: Literal[167,173] value="json" raw="'json'"
  body[3]: ExportNamedDeclaration[182,199]
    declaration: VariableDeclaration[189,199] kind="var"
      declarations: VariableDeclarator[193,198]
        id: Identifier[193,194] name="p"
        init: Literal[197,198] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
import json from "./foo.json" with { type: "json" };
import("foo.json", { with: { type: "json" } });

import test from "./asdf" with { type: "json" };
export var p = 5;
```

## prints {"mode":"minify"}: code

```
import json from"./foo.json"with{type:"json"};import("foo.json",{with:{type:"json"}});import test from"./asdf"with{type:"json"};export var p=5;
```

## prints {"mode":"copy"}: code

```

      import json from "./foo.json" with { type: "json" };
      import("foo.json" , { with: { type: "json" } });

      import test from './asdf'
      with { type: 'json' }
      export var p = 5;
    
```
