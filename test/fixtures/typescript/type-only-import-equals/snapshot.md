## blanks: code

```
;                                   
;                            

```

## writes TypeScript's nodes: tree

```
Program[0,67] sourceType="module"
  body[0]: ExportNamedDeclaration[0,36] exportKind="value"
    declaration: TSImportEqualsDeclaration[7,36] importKind="type"
      id: Identifier[19,20] name="a"
      moduleReference: TSExternalModuleReference[23,35]
        expression: Literal[31,34] value="a" raw="\"a\""
  body[1]: TSImportEqualsDeclaration[37,66] importKind="type"
    id: Identifier[49,50] name="b"
    moduleReference: TSExternalModuleReference[53,65]
      expression: Literal[61,64] value="b" raw="\"b\""
```

## tokenizes: tokens

```
;[0,1] ;[37,38] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
```

## prints {"mode":"copy"}: code

```
;                                   
;                            

```

## prints {"typescript":true,"mode":"beautify"}: code

```
export import type a = require("a");
import type b = require("b");
```

## prints {"typescript":true,"mode":"minify"}: code

```
export import type a=require("a");import type b=require("b");
```
