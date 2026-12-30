## blanks: code

```
const as = 1;
export {               };
declare
let a;
declare
;          

```

## writes TypeScript's nodes: tree

```
Program[0,75] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="const"
    declarations: VariableDeclarator[6,12]
      id: Identifier[6,8] name="as"
      init: Literal[11,12] value=1 raw="1"
  body[1]: ExportNamedDeclaration[14,39] exportKind="value"
    specifiers: ExportSpecifier[23,36] exportKind="type"
      local: Identifier[28,30] name="as"
      exported: Identifier[34,36] name="as"
  body[2]: ExpressionStatement[40,47]
    expression: Identifier[40,47] name="declare"
  body[3]: VariableDeclaration[48,54] kind="let"
    declarations: VariableDeclarator[52,53]
      id: Identifier[52,53] name="a"
  body[4]: ExpressionStatement[55,62]
    expression: Identifier[55,62] name="declare"
  body[5]: TSTypeAliasDeclaration[63,74]
    id: Identifier[68,69] name="A"
    typeAnnotation: TSTypeReference[72,73]
      typeName: Identifier[72,73] name="b"
```

## tokenizes: tokens

```
const[0,5] name[6,8] =[9,10] num[11,12] ;[12,13] export[14,20] {[21,22] }[37,38] ;[38,39] name[40,47] name[48,51] name[52,53] ;[53,54] name[55,62] ;[63,64] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="const"
    declarations: VariableDeclarator[6,12]
      id: Identifier[6,8] name="as"
      init: Literal[11,12] value=1 raw="1"
  body[1]: ExportNamedDeclaration[14,39]
  body[2]: ExpressionStatement[40,47]
    expression: Identifier[40,47] name="declare"
  body[3]: VariableDeclaration[48,54] kind="let"
    declarations: VariableDeclarator[52,53]
      id: Identifier[52,53] name="a"
  body[4]: ExpressionStatement[55,62]
    expression: Identifier[55,62] name="declare"
```

## prints {"mode":"beautify"}: code

```
const as = 1;
export {};
declare;
let a;
declare;
```

## prints {"mode":"minify"}: code

```
const as=1;export{};declare;let a;declare;
```

## prints {"mode":"copy"}: code

```
const as = 1;
export {               };
declare
let a;
declare
;          

```

## prints {"typescript":true,"mode":"beautify"}: code

```
const as = 1;
export { type as };
declare;
let a;
declare;
type A = b;
```

## prints {"typescript":true,"mode":"minify"}: code

```
const as=1;export{type as};declare;let a;declare;type A=b;
```
