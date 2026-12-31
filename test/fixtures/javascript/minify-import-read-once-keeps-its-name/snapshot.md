## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[78,159|80,159|78,80]// import[160,166] {[167,168] name[169,173] ,[173,174] name[175,179] ,[179,180] name[181,185] ,[185,186] name[187,191] }[192,193] name[194,198] string[199,206|200,205]="./dep" ;[206,207] export[209,215] class[216,221] name[222,223] extends[224,231] name[232,236] ([236,237] )[237,238] {[239,240] }[240,241] export[242,248] class[249,254] name[255,256] extends[257,264] name[265,269] ([269,270] )[270,271] {[272,273] }[273,274] export[275,281] class[282,287] name[288,289] extends[290,297] name[298,302] ([302,303] )[303,304] {[305,306] }[306,307] export[308,314] class[315,320] name[321,322] extends[323,330] name[331,335] ([335,336] )[336,337] {[338,339] }[339,340] export[341,347] const[348,353] name[354,357] =[358,359] ([360,361] name[361,365] )[365,366] =>[367,369] {[370,371] const[373,378] name[379,383] =[384,385] [[386,387] ][387,388] ;[388,389] function[391,399] name[400,403] ([403,404] name[404,409] )[409,410] {[411,412] if[415,417] ([418,419] name[419,424] )[424,425] name[426,430] .[430,431] name[431,435] ([435,436] name[436,441] )[441,442] ;[442,443] return[446,452] name[453,457] .[457,458] name[458,464] ;[464,465] }[467,468] name[470,474] .[474,475] name[475,482] ([482,483] ([483,484] name[484,488] )[488,489] =>[490,492] name[493,496] ([496,497] name[497,501] .[501,502] name[502,507] )[507,508] )[508,509] ;[509,510] return[512,518] name[519,523] ;[523,524] }[525,526] ;[526,527] end=528
```

## parses: tree

```
Program[0,528] sourceType="module"
  body[0]: ImportDeclaration[160,207]
    specifiers[0]: ImportSpecifier[169,173]
      imported: Identifier[169,173] name="getA"
      local: Identifier[169,173] name="getA"
    specifiers[1]: ImportSpecifier[175,179]
      imported: Identifier[175,179] name="getB"
      local: Identifier[175,179] name="getB"
    specifiers[2]: ImportSpecifier[181,185]
      imported: Identifier[181,185] name="getC"
      local: Identifier[181,185] name="getC"
    specifiers[3]: ImportSpecifier[187,191]
      imported: Identifier[187,191] name="getD"
      local: Identifier[187,191] name="getD"
    source: Literal[199,206] value="./dep" raw="\"./dep\""
  body[1]: ExportNamedDeclaration[209,241]
    declaration: ClassDeclaration[216,241]
      id: Identifier[222,223] name="A"
      superClass: CallExpression[232,238]
        callee: Identifier[232,236] name="getA"
      body: ClassBody[239,241]
  body[2]: ExportNamedDeclaration[242,274]
    declaration: ClassDeclaration[249,274]
      id: Identifier[255,256] name="B"
      superClass: CallExpression[265,271]
        callee: Identifier[265,269] name="getB"
      body: ClassBody[272,274]
  body[3]: ExportNamedDeclaration[275,307]
    declaration: ClassDeclaration[282,307]
      id: Identifier[288,289] name="C"
      superClass: CallExpression[298,304]
        callee: Identifier[298,302] name="getC"
      body: ClassBody[305,307]
  body[4]: ExportNamedDeclaration[308,340]
    declaration: ClassDeclaration[315,340]
      id: Identifier[321,322] name="D"
      superClass: CallExpression[331,337]
        callee: Identifier[331,335] name="getD"
      body: ClassBody[338,340]
  body[5]: ExportNamedDeclaration[341,527]
    declaration: VariableDeclaration[348,527] kind="const"
      declarations: VariableDeclarator[354,526]
        id: Identifier[354,357] name="run"
        init: ArrowFunctionExpression[360,526]
          params: Identifier[361,365] name="list"
          body: BlockStatement[370,526]
            body[0]: VariableDeclaration[373,389] kind="const"
              declarations: VariableDeclarator[379,388]
                id: Identifier[379,383] name="kept"
                init: ArrayExpression[386,388]
            body[1]: FunctionDeclaration[391,468]
              id: Identifier[400,403] name="add"
              params: Identifier[404,409] name="value"
              body: BlockStatement[411,468]
                body[0]: IfStatement[415,443]
                  test: Identifier[419,424] name="value"
                  consequent: ExpressionStatement[426,443]
                    expression: CallExpression[426,442]
                      callee: MemberExpression[426,435]
                        object: Identifier[426,430] name="kept"
                        property: Identifier[431,435] name="push"
                      arguments: Identifier[436,441] name="value"
                body[1]: ReturnStatement[446,465]
                  argument: MemberExpression[453,464]
                    object: Identifier[453,457] name="kept"
                    property: Identifier[458,464] name="length"
            body[2]: ExpressionStatement[470,510]
              expression: CallExpression[470,509]
                callee: MemberExpression[470,482]
                  object: Identifier[470,474] name="list"
                  property: Identifier[475,482] name="forEach"
                arguments: ArrowFunctionExpression[483,508] expression
                  params: Identifier[484,488] name="item"
                  body: CallExpression[493,508]
                    callee: Identifier[493,496] name="add"
                    arguments: MemberExpression[497,507]
                      object: Identifier[497,501] name="item"
                      property: Identifier[502,507] name="value"
            body[3]: ReturnStatement[512,524]
              argument: Identifier[519,523] name="kept"
```

## prints {"mode":"beautify"}: code

```
import { getA, getB, getC, getD } from "./dep";

export class A extends(getA()){}
export class B extends(getB()){}
export class C extends(getC()){}
export class D extends(getD()){}
export const run = (list) => {
  const kept = [];
  function add(value) {
    if (value) kept.push(value);
    return kept.length;
  }
  list.forEach((item) => add(item.value));
  return kept;
};
```

## prints {"mode":"minify"}: code

```
import{getA,getB,getC,getD}from"./dep";export class A extends(getA()){}export class B extends(getB()){}export class C extends(getC()){}export class D extends(getD()){}export const run=list=>{const kept=[];function add(value){if(value)kept.push(value);return kept.length}list.forEach(item=>add(item.value));return kept};
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true}: code

```
import{getA,getB,getC,getD}from"./dep";export class A extends(getA()){}export class B extends(getB()){}export class C extends(getC()){}export class D extends(getD()){}export const run=e=>{let t=[];return e.forEach(e=>function(e){return e&&t.push(e),t.length}(e.value)),t};
```

## prints {"mode":"copy"}: code

```
// An import's own name is no read of it: beside a function that moves to its
// call too, one read once stays as it is, which an alias would only spell again.
import { getA, getB, getC, getD } from "./dep";

export class A extends getA() {}
export class B extends getB() {}
export class C extends getC() {}
export class D extends getD() {}
export const run = (list) => {
	const kept = [];
	function add(value) {
		if (value) kept.push(value);
		return kept.length;
	}
	list.forEach((item) => add(item.value));
	return kept;
};

```
