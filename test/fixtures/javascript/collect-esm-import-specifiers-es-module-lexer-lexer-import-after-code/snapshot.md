## tokenizes: tokens

```
export[7,13] function[14,22] name[23,24] ([25,26] )[26,27] {[28,29] name[38,39] ([39,40] )[40,41] ;[41,42] }[49,50] import[58,64] {[65,66] name[67,68] }[69,70] name[71,75] string[76,97|77,96]="./test-circular2.js" ;[97,98] end=103
```

## parses: tree

```
Program[0,103] sourceType="module"
  body[0]: ExportNamedDeclaration[7,50]
    declaration: FunctionDeclaration[14,50]
      id: Identifier[23,24] name="f"
      body: BlockStatement[28,50]
        body: ExpressionStatement[38,42]
          expression: CallExpression[38,41]
            callee: Identifier[38,39] name="g"
  body[1]: ImportDeclaration[58,98]
    specifiers: ImportSpecifier[67,68]
      imported: Identifier[67,68] name="g"
      local: Identifier[67,68] name="g"
    source: Literal[76,97] value="./test-circular2.js" raw="'./test-circular2.js'"
```

## prints {"mode":"beautify"}: code

```
export function f() {
  g();
}

import { g } from "./test-circular2.js";
```

## prints {"mode":"minify"}: code

```
export function f(){g()}import{g}from"./test-circular2.js";
```

## prints {"mode":"copy"}: code

```

      export function f () {
        g();
      }

      import { g } from './test-circular2.js';
    
```
