## blanks: code

```
;                              
;                                              
const after = 1;

```

## tokenizes: tokens

```
;[0,1] ;[32,33] const[80,85] name[86,91] =[92,93] num[94,95] ;[95,96] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body: VariableDeclaration[80,96] kind="const"
    declarations: VariableDeclarator[86,95]
      id: Identifier[86,91] name="after"
      init: Literal[94,95] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const after = 1;
```

## prints {"mode":"minify"}: code

```
const after=1;
```

## prints {"mode":"copy"}: code

```
;                              
;                                              
const after = 1;

```

## writes TypeScript's nodes: tree

```
Program[0,97] sourceType="module"
  body[0]: TSImportEqualsDeclaration[0,31] importKind="type"
    id: Identifier[12,17] name="Alias"
    moduleReference: TSQualifiedName[20,30]
      left: Identifier[20,25] name="Other"
      right: Identifier[26,30] name="Name"
  body[1]: TSImportEqualsDeclaration[32,79] importKind="type"
    id: Identifier[44,53] name="Qualified"
    moduleReference: TSExternalModuleReference[56,78]
      expression: Literal[64,77] value="./qualified" raw="\"./qualified\""
  body[2]: VariableDeclaration[80,96] kind="const"
    declarations: VariableDeclarator[86,95]
      id: Identifier[86,91] name="after"
      init: Literal[94,95] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
import type Alias = Other.Name;
import type Qualified = require("./qualified");
const after = 1;
```

## prints {"typescript":true,"mode":"minify"}: code

```
import type Alias=Other.Name;import type Qualified=require("./qualified");const after=1;
```
