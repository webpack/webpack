## tokenizes: tokens

```
comment[0,78|2,78|0,2]// comment[79,145|81,145|79,81]// import[146,152] {[153,154] name[155,156] name[157,159] name[160,163] ,[163,164] name[165,166] }[167,168] name[169,173] string[174,182|175,181]="./tags" ;[182,183] import[184,190] {[191,192] name[193,194] name[195,197] name[198,203] }[204,205] name[206,210] string[211,221|212,220]="./others" ;[221,222] name[224,227] name[228,233] =[234,235] name[236,243] ([243,244] )[244,245] ;[245,246] export[247,253] name[254,259] function[260,268] name[269,274] ([274,275] name[275,283] )[283,284] {[285,286] name[288,291] name[292,298] =[299,300] name[301,306] name[307,313] ([313,314] )[314,315] ;[315,316] name[318,326] ([326,327] name[327,332] ,[332,333] name[334,340] ,[340,341] name[342,343] )[343,344] ;[344,345] }[346,347] export[348,354] function[355,363] name[364,369] ([369,370] {[370,371] name[372,373] =[374,375] num[376,377] ,[377,378] name[379,380] }[381,382] )[382,383] {[384,385] return[387,393] {[394,395] name[396,397] ,[397,398] name[399,400] ,[400,401] name[402,403] :[403,404] name[405,410] ,[410,411] name[412,413] :[413,414] name[415,418] `[418,419] template[419,420] `[420,421] }[422,423] ;[423,424] }[425,426] function[427,435] name[436,444] ([444,445] name[445,450] ,[450,451] name[452,458] )[458,459] {[460,461] return[463,469] name[470,471] .[471,472] name[472,477] ([477,478] name[478,483] )[483,484] +/-[485,486] name[487,488] ([488,489] name[489,495] )[495,496] ;[496,497] }[498,499] export[500,506] {[507,508] name[509,517] name[518,520] name[521,522] }[523,524] ;[524,525] end=526
```

## parses: tree

```
Program[0,526] sourceType="module"
  body[0]: ImportDeclaration[146,183]
    specifiers[0]: ImportSpecifier[155,163]
      imported: Identifier[155,156] name="m"
      local: Identifier[160,163] name="tag"
    specifiers[1]: ImportSpecifier[165,166]
      imported: Identifier[165,166] name="n"
      local: Identifier[165,166] name="n"
    source: Literal[174,182] value="./tags" raw="\"./tags\""
  body[1]: ImportDeclaration[184,222]
    specifiers: ImportSpecifier[193,203]
      imported: Identifier[193,194] name="e"
      local: Identifier[198,203] name="other"
    source: Literal[211,221] value="./others" raw="\"./others\""
  body[2]: VariableDeclaration[224,246] kind="let"
    declarations: VariableDeclarator[228,245]
      id: Identifier[228,233] name="shown"
      init: CallExpression[236,245]
        callee: Identifier[236,243] name="outside"
  body[3]: ExportNamedDeclaration[247,347]
    declaration: FunctionDeclaration[254,347] async
      id: Identifier[269,274] name="start"
      params: Identifier[275,283] name="callback"
      body: BlockStatement[285,347]
        body[0]: VariableDeclaration[288,316] kind="let"
          declarations: VariableDeclarator[292,315]
            id: Identifier[292,298] name="number"
            init: AwaitExpression[301,315]
              argument: CallExpression[307,315]
                callee: Identifier[307,313] name="loaded"
        body[1]: ExpressionStatement[318,345]
          expression: CallExpression[318,344]
            callee: Identifier[318,326] name="callback"
            arguments[0]: Identifier[327,332] name="shown"
            arguments[1]: Identifier[334,340] name="number"
            arguments[2]: Identifier[342,343] name="n"
  body[4]: ExportNamedDeclaration[348,426]
    declaration: FunctionDeclaration[355,426]
      id: Identifier[364,369] name="keyed"
      params: ObjectPattern[370,382]
        properties[0]: Property[372,377] shorthand kind="init"
          key: Identifier[372,373] name="a"
          value: AssignmentPattern[372,377]
            left: Identifier[372,373] name="a"
            right: Literal[376,377] value=1 raw="1"
        properties[1]: Property[379,380] shorthand kind="init"
          key: Identifier[379,380] name="t"
          value: Identifier[379,380] name="t"
      body: BlockStatement[384,426]
        body: ReturnStatement[387,424]
          argument: ObjectExpression[394,423]
            properties[0]: Property[396,397] shorthand kind="init"
              key: Identifier[396,397] name="a"
              value: Identifier[396,397] name="a"
            properties[1]: Property[399,400] shorthand kind="init"
              key: Identifier[399,400] name="t"
              value: Identifier[399,400] name="t"
            properties[2]: Property[402,410] kind="init"
              key: Identifier[402,403] name="e"
              value: Identifier[405,410] name="other"
            properties[3]: Property[412,421] kind="init"
              key: Identifier[412,413] name="r"
              value: TaggedTemplateExpression[415,421]
                tag: Identifier[415,418] name="tag"
                quasi: TemplateLiteral[418,421]
                  quasis: TemplateElement[419,420] value={"raw":"x","cooked":"x"} tail
  body[5]: FunctionDeclaration[427,499]
    id: Identifier[436,444] name="exported"
    params[0]: Identifier[445,450] name="first"
    params[1]: Identifier[452,458] name="second"
    body: BlockStatement[460,499]
      body: ReturnStatement[463,497]
        argument: BinaryExpression[470,496] operator="+"
          left: CallExpression[470,484]
            callee: MemberExpression[470,477]
              object: Identifier[470,471] name="e"
              property: Identifier[472,477] name="first"
            arguments: Identifier[478,483] name="first"
          right: CallExpression[487,496]
            callee: Identifier[487,488] name="t"
            arguments: Identifier[489,495] name="second"
  body[6]: ExportNamedDeclaration[500,525]
    specifiers: ExportSpecifier[509,522]
      local: Identifier[509,517] name="exported"
      exported: Identifier[521,522] name="i"
```

## prints {"mode":"beautify"}: code

```
import { m as tag, n } from "./tags";
import { e as other } from "./others";

let shown = outside();
export async function start(callback) {
  let number = await loaded();
  callback(shown, number, n);
}
export function keyed({ a = 1, t }) {
  return { a: a, t: t, e: other, r: tag`x` };
}
function exported(first, second) {
  return e.first(first) + t(second);
}
export { exported as i };
```

## prints {"mode":"minify"}: code

```
import{m as tag,n}from"./tags";import{e as other}from"./others";let shown=outside();export async function start(callback){let number=await loaded();callback(shown,number,n)}export function keyed({a=1,t}){return{a:a,t:t,e:other,r:tag`x`}}function exported(first,second){return e.first(first)+t(second)}export{exported as i};
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true}: code

```
import{m,n}from"./tags";import{e as r}from"./others";let o=outside();export async function start(t){let e=await loaded();t(o,e,n)}export function keyed({a:t=1,t:e}){return{a:t,t:e,e:r,r:m`x`}}function i(r,o){return e.first(r)+t(o)}export{i};
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":false,"mangle":{"reserved":["t"]}}: code

```
import{m,n}from"./tags";import{e as r}from"./others";let o=outside();export async function start(e){let r=await loaded();e(o,r,n)}export function keyed({a:e=1,t}){return{a:e,t,e:r,r:m`x`}}function i(r,o){return e.first(r)+t(o)}export{i};
```

## prints {"mode":"copy"}: code

```
// A short program's names take the letters gzip codes smallest, but for one a
// key, import or export spells, and one naming something else. 💭
import { m as tag, n } from "./tags";
import { e as other } from "./others";

let shown = outside();
export async function start(callback) {
	let number = await loaded();
	callback(shown, number, n);
}
export function keyed({ a = 1, t }) {
	return { a, t, e: other, r: tag`x` };
}
function exported(first, second) {
	return e.first(first) + t(second);
}
export { exported as i };

```
