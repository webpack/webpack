## tokenizes: tokens

```
import[0,6] {[6,7] name[7,21] name[22,24] name[25,26] }[26,27] name[27,31] string[31,41|32,40]="lit-html" ;[41,42] import[42,48] {[48,49] name[49,50] name[51,53] name[54,55] }[55,56] name[56,60] string[60,81|61,80]="./chunk-4be41b30.js" ;[81,82] export[82,88] {[88,89] name[89,90] name[91,93] name[94,111] ,[111,112] name[112,113] name[114,116] name[117,131] ,[131,132] name[132,133] name[134,136] name[137,141] ,[141,142] name[142,143] name[144,146] name[147,150] }[150,151] name[151,155] string[155,176|156,175]="./chunk-4be41b30.js" ;[176,177] name[177,183] .[183,184] name[184,209] =[209,210] string[210,216|211,215]="asdf" ;[216,217] end=217
```

## parses: tree

```
Program[0,217] sourceType="module"
  body[0]: ImportDeclaration[0,42]
    specifiers: ImportSpecifier[7,26]
      imported: Identifier[7,21] name="TemplateResult"
      local: Identifier[25,26] name="t"
    source: Literal[31,41] value="lit-html" raw="\"lit-html\""
  body[1]: ImportDeclaration[42,82]
    specifiers: ImportSpecifier[49,55]
      imported: Identifier[49,50] name="a"
      local: Identifier[54,55] name="e"
    source: Literal[60,81] value="./chunk-4be41b30.js" raw="\"./chunk-4be41b30.js\""
  body[2]: ExportNamedDeclaration[82,177]
    specifiers[0]: ExportSpecifier[89,111]
      local: Identifier[89,90] name="j"
      exported: Identifier[94,111] name="SVGTemplateResult"
    specifiers[1]: ExportSpecifier[112,131]
      local: Identifier[112,113] name="i"
      exported: Identifier[117,131] name="TemplateResult"
    specifiers[2]: ExportSpecifier[132,141]
      local: Identifier[132,133] name="g"
      exported: Identifier[137,141] name="html"
    specifiers[3]: ExportSpecifier[142,150]
      local: Identifier[142,143] name="h"
      exported: Identifier[147,150] name="svg"
    source: Literal[155,176] value="./chunk-4be41b30.js" raw="\"./chunk-4be41b30.js\""
  body[3]: ExpressionStatement[177,217]
    expression: AssignmentExpression[177,216] operator="="
      left: MemberExpression[177,209]
        object: Identifier[177,183] name="window"
        property: Identifier[184,209] name="JSCompiler_renameProperty"
      right: Literal[210,216] value="asdf" raw="'asdf'"
```

## prints {"mode":"beautify"}: code

```
import { TemplateResult as t } from "lit-html";
import { a as e } from "./chunk-4be41b30.js";
export {
  j as SVGTemplateResult,
  i as TemplateResult,
  g as html,
  h as svg
} from "./chunk-4be41b30.js";
window.JSCompiler_renameProperty = "asdf";
```

## prints {"mode":"minify"}: code

```
import{TemplateResult as t}from"lit-html";import{a as e}from"./chunk-4be41b30.js";export{j as SVGTemplateResult,i as TemplateResult,g as html,h as svg}from"./chunk-4be41b30.js";window.JSCompiler_renameProperty="asdf";
```

## prints {"mode":"copy"}: code

```
import{TemplateResult as t}from"lit-html";import{a as e}from"./chunk-4be41b30.js";export{j as SVGTemplateResult,i as TemplateResult,g as html,h as svg}from"./chunk-4be41b30.js";window.JSCompiler_renameProperty='asdf';
```
