## tokenizes: tokens

```
import[0,6] *[7,8] name[9,11] name[12,17] name[18,22] string[23,30|24,29]="space" ;[30,31] import[32,38] name[39,44] ,[44,45] {[46,47] name[48,53] }[54,55] name[56,60] string[61,68|62,67]="named" ;[68,69] export[71,77] function[78,86] name[87,91] ([91,92] )[92,93] {[94,95] const[97,102] name[103,108] =[109,110] name[111,116] ;[116,117] return[119,125] ([126,127] )[127,128] =>[129,131] [[132,133] name[133,138] ,[138,139] name[140,145] .[145,146] name[146,147] ,[147,148] name[149,154] .[154,155] name[155,156] ([156,157] )[157,158] ][158,159] ;[159,160] }[161,162] comment[163,233|165,233|163,165]// export[234,240] function[241,249] name[250,258] ([258,259] )[259,260] {[261,262] const[264,269] name[270,275] =[276,277] name[278,283] ;[283,284] return[286,292] name[293,298] =>[299,301] [[302,303] name[303,308] ,[308,309] name[310,315] .[315,316] name[316,317] ,[317,318] name[319,324] .[324,325] name[325,326] ][326,327] ;[327,328] }[329,330] comment[331,400|333,400|331,333]// export[401,407] function[408,416] name[417,425] ([425,426] )[426,427] {[428,429] const[431,436] name[437,442] =[443,444] name[445,450] ;[450,451] const[453,458] name[459,465] =[466,467] name[468,473] ;[473,474] return[476,482] ([483,484] )[484,485] =>[486,488] [[489,490] name[490,495] ,[495,496] name[497,502] ,[502,503] name[504,510] ,[510,511] name[512,518] ][518,519] ;[519,520] }[521,522] end=523
```

## parses: tree

```
Program[0,523] sourceType="module"
  body[0]: ImportDeclaration[0,31]
    specifiers: ImportNamespaceSpecifier[7,17]
      local: Identifier[12,17] name="space"
    source: Literal[23,30] value="space" raw="\"space\""
  body[1]: ImportDeclaration[32,69]
    specifiers[0]: ImportDefaultSpecifier[39,44]
      local: Identifier[39,44] name="value"
    specifiers[1]: ImportSpecifier[48,53]
      imported: Identifier[48,53] name="named"
      local: Identifier[48,53] name="named"
    source: Literal[61,68] value="named" raw="\"named\""
  body[2]: ExportNamedDeclaration[71,162]
    declaration: FunctionDeclaration[78,162]
      id: Identifier[87,91] name="read"
      body: BlockStatement[94,162]
        body[0]: VariableDeclaration[97,117] kind="const"
          declarations: VariableDeclarator[103,116]
            id: Identifier[103,108] name="alias"
            init: Identifier[111,116] name="space"
        body[1]: ReturnStatement[119,160]
          argument: ArrowFunctionExpression[126,159] expression
            body: ArrayExpression[132,159]
              elements[0]: Identifier[133,138] name="alias"
              elements[1]: MemberExpression[140,147]
                object: Identifier[140,145] name="alias"
                property: Identifier[146,147] name="a"
              elements[2]: CallExpression[149,158]
                callee: MemberExpression[149,156]
                  object: Identifier[149,154] name="alias"
                  property: Identifier[155,156] name="b"
  body[3]: ExportNamedDeclaration[234,330]
    declaration: FunctionDeclaration[241,330]
      id: Identifier[250,258] name="shadowed"
      body: BlockStatement[261,330]
        body[0]: VariableDeclaration[264,284] kind="const"
          declarations: VariableDeclarator[270,283]
            id: Identifier[270,275] name="alias"
            init: Identifier[278,283] name="space"
        body[1]: ReturnStatement[286,328]
          argument: ArrowFunctionExpression[293,327] expression
            params: Identifier[293,298] name="space"
            body: ArrayExpression[302,327]
              elements[0]: Identifier[303,308] name="space"
              elements[1]: MemberExpression[310,317]
                object: Identifier[310,315] name="alias"
                property: Identifier[316,317] name="c"
              elements[2]: MemberExpression[319,326]
                object: Identifier[319,324] name="alias"
                property: Identifier[325,326] name="d"
  body[4]: ExportNamedDeclaration[401,522]
    declaration: FunctionDeclaration[408,522]
      id: Identifier[417,425] name="snapshot"
      body: BlockStatement[428,522]
        body[0]: VariableDeclaration[431,451] kind="const"
          declarations: VariableDeclarator[437,450]
            id: Identifier[437,442] name="first"
            init: Identifier[445,450] name="value"
        body[1]: VariableDeclaration[453,474] kind="const"
          declarations: VariableDeclarator[459,473]
            id: Identifier[459,465] name="second"
            init: Identifier[468,473] name="named"
        body[2]: ReturnStatement[476,520]
          argument: ArrowFunctionExpression[483,519] expression
            body: ArrayExpression[489,519]
              elements[0]: Identifier[490,495] name="first"
              elements[1]: Identifier[497,502] name="first"
              elements[2]: Identifier[504,510] name="second"
              elements[3]: Identifier[512,518] name="second"
```

## prints {"mode":"beautify"}: code

```
import * as space from "space";
import value, { named } from "named";

export function read() {
  const alias = space;
  return () => [alias, alias.a, alias.b()];
}
export function shadowed() {
  const alias = space;
  return (space) => [space, alias.c, alias.d];
}
export function snapshot() {
  const first = value;
  const second = named;
  return () => [first, first, second, second];
}
```

## prints {"mode":"minify"}: code

```
import*as space from"space";import value,{named}from"named";export function read(){const alias=space;return()=>[alias,alias.a,alias.b()]}export function shadowed(){const alias=space;return space=>[space,alias.c,alias.d]}export function snapshot(){const first=value;const second=named;return()=>[first,first,second,second]}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
import*as space from"space";import value,{named}from"named";export function read(){return()=>[space,space.a,space.b()]}export function shadowed(){let alias=space;return space=>[space,alias.c,alias.d]}export function snapshot(){let first=value,second=named;return()=>[first,first,second,second]}
```

## prints {"mode":"minify","compress":{"passes":2,"toplevel":true},"mangle":{"toplevel":true}}: code

```
import*as a from"space";import s,{named as e}from"named";export function read(){return()=>[a,a.a,a.b()]}export function shadowed(){let s=a;return a=>[a,s.c,s.d]}export function snapshot(){let a=s,n=e;return()=>[a,a,n,n]}
```

## prints {"mode":"copy"}: code

```
import * as space from "space";
import value, { named } from "named";

export function read() {
	const alias = space;
	return () => [alias, alias.a, alias.b()];
}
// A name declared around a read hides the namespace: the alias stays.
export function shadowed() {
	const alias = space;
	return space => [space, alias.c, alias.d];
}
// The module exporting these can set them again: their aliases stay.
export function snapshot() {
	const first = value;
	const second = named;
	return () => [first, first, second, second];
}

```
