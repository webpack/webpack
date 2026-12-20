## tokenizes: tokens

```
export[9,15] {[16,17] name[28,31] ,[31,32] name[43,47] name[48,50] name[51,55] ,[55,56] string[67,87|68,86]=" {left-curlybrace " ,[87,88] string[99,118|100,117]=" {curly-brackets}" name[119,121] string[122,138|123,137]="@notidentifier" ,[138,139] string[150,153|151,152]="?" name[154,156] string[157,169|158,168]="identifier" ,[169,170] }[179,180] name[181,185] string[186,197|187,196]="./mod0.js" ;[197,198] export[207,213] {[214,215] string[216,238|217,237]="p as 'z' from 'asdf'" name[239,241] string[242,246|243,245]="z'" }[247,248] name[249,253] string[254,260|255,259]="asdf" ;[260,261] export[270,276] {[277,278] string[279,283|280,282]="z'" name[284,286] string[287,309|288,308]="p as 'z' from 'asdf'" }[310,311] name[312,316] string[317,323|318,322]="asdf" ;[323,324] end=324
```

## parses: tree

```
Program[0,324] sourceType="module"
  body[0]: ExportNamedDeclaration[9,198]
    specifiers[0]: ExportSpecifier[28,31]
      local: Identifier[28,31] name="foo"
      exported: Identifier[28,31] name="foo"
    specifiers[1]: ExportSpecifier[43,55]
      local: Identifier[43,47] name="foo1"
      exported: Identifier[51,55] name="foo2"
    specifiers[2]: ExportSpecifier[67,87]
      local: Literal[67,87] value=" {left-curlybrace " raw="\" {left-curlybrace \""
      exported: Literal[67,87] value=" {left-curlybrace " raw="\" {left-curlybrace \""
    specifiers[3]: ExportSpecifier[99,138]
      local: Literal[99,118] value=" {curly-brackets}" raw="\" {curly-brackets}\""
      exported: Literal[122,138] value="@notidentifier" raw="\"@notidentifier\""
    specifiers[4]: ExportSpecifier[150,169]
      local: Literal[150,153] value="?" raw="\"?\""
      exported: Literal[157,169] value="identifier" raw="\"identifier\""
    source: Literal[186,197] value="./mod0.js" raw="'./mod0.js'"
  body[1]: ExportNamedDeclaration[207,261]
    specifiers: ExportSpecifier[216,246]
      local: Literal[216,238] value="p as 'z' from 'asdf'" raw="\"p as 'z' from 'asdf'\""
      exported: Literal[242,246] value="z'" raw="\"z'\""
    source: Literal[254,260] value="asdf" raw="'asdf'"
  body[2]: ExportNamedDeclaration[270,324]
    specifiers: ExportSpecifier[279,309]
      local: Literal[279,283] value="z'" raw="\"z'\""
      exported: Literal[287,309] value="p as 'z' from 'asdf'" raw="\"p as 'z' from 'asdf'\""
    source: Literal[317,323] value="asdf" raw="'asdf'"
```

## prints {"mode":"beautify"}: code

```
export {
  foo,
  foo1 as foo2,
  " {left-curlybrace ",
  " {curly-brackets}" as "@notidentifier",
  "?" as "identifier"
} from "./mod0.js";
export { "p as 'z' from 'asdf'" as "z'" } from "asdf";
export { "z'" as "p as 'z' from 'asdf'" } from "asdf";
```

## prints {"mode":"minify"}: code

```
export{foo,foo1 as foo2," {left-curlybrace "," {curly-brackets}"as"@notidentifier","?"as"identifier"}from"./mod0.js";export{"p as 'z' from 'asdf'"as"z'"}from"asdf";export{"z'"as"p as 'z' from 'asdf'"}from"asdf";
```

## prints {"mode":"copy"}: code

```

        export {
          foo,
          foo1 as foo2,
          " {left-curlybrace ",
          " {curly-brackets}" as "@notidentifier",
          "?" as "identifier",
        } from './mod0.js';
        export { "p as 'z' from 'asdf'" as "z'" } from 'asdf';
        export { "z'" as "p as 'z' from 'asdf'" } from 'asdf';
```
