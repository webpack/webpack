## blanks: code

```
;                                   
;                          
;                                             
;                          
export {         d } from "./mixed";
export { e,        };
export {        };
const e = 1;

```

## tokenizes: tokens

```
;[0,1] ;[37,38] ;[65,66] ;[112,113] export[140,146] {[147,148] name[157,158] }[159,160] name[161,165] string[166,175|167,174]="./mixed" ;[175,176] export[177,183] {[184,185] name[186,187] ,[187,188] }[196,197] ;[197,198] export[199,205] {[206,207] }[215,216] ;[216,217] const[218,223] name[224,225] =[226,227] num[228,229] ;[229,230] end=231
```

## parses: tree

```
Program[0,231] sourceType="module"
  body[0]: ExportNamedDeclaration[140,176]
    specifiers: ExportSpecifier[157,158]
      local: Identifier[157,158] name="d"
      exported: Identifier[157,158] name="d"
    source: Literal[166,175] value="./mixed" raw="\"./mixed\""
  body[1]: ExportNamedDeclaration[177,198]
    specifiers: ExportSpecifier[186,187]
      local: Identifier[186,187] name="e"
      exported: Identifier[186,187] name="e"
  body[2]: ExportNamedDeclaration[199,217]
  body[3]: VariableDeclaration[218,230] kind="const"
    declarations: VariableDeclarator[224,229]
      id: Identifier[224,225] name="e"
      init: Literal[228,229] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export { d } from "./mixed";
export { e };
export {};
const e = 1;
```

## prints {"mode":"minify"}: code

```
export{d}from"./mixed";export{e};export{};const e=1;
```

## prints {"mode":"copy"}: code

```
;                                   
;                          
;                                             
;                          
export {         d } from "./mixed";
export { e,        };
export {        };
const e = 1;

```
