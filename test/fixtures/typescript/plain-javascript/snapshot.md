## blanks: code

```
import { a } from "./a";
export const b = a < 1 ? (a) : 2;
function c(d = 1, ...e) {
	return d ? e : [];
}
class F extends G {
	static #h = 1;
	get i() {
		return F.#h;
	}
}
label: for (const j of [1]) break label;
const k = /regexp/g.test("x") ? `template ${a}` : null;

```

## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] }[11,12] name[13,17] string[18,23|19,22]="./a" ;[23,24] export[25,31] const[32,37] name[38,39] =[40,41] name[42,43] </>/<=/>=[44,45] num[46,47] ?[48,49] ([50,51] name[51,52] )[52,53] :[54,55] num[56,57] ;[57,58] function[59,67] name[68,69] ([69,70] name[70,71] =[72,73] num[74,75] ,[75,76] ...[77,80] name[80,81] )[81,82] {[83,84] return[86,92] name[93,94] ?[95,96] name[97,98] :[99,100] [[101,102] ][102,103] ;[103,104] }[105,106] class[107,112] name[113,114] extends[115,122] name[123,124] {[125,126] name[128,134] privateId[135,137|136,137]="h" =[138,139] num[140,141] ;[141,142] name[144,147] name[148,149] ([149,150] )[150,151] {[152,153] return[156,162] name[163,164] .[164,165] privateId[165,167|166,167]="h" ;[167,168] }[170,171] }[172,173] name[174,179] :[179,180] for[181,184] ([185,186] const[186,191] name[192,193] name[194,196] [[197,198] num[198,199] ][199,200] )[200,201] break[202,207] name[208,213] ;[213,214] const[215,220] name[221,222] =[223,224] regexp[225,234|226,232|233,234]=/regexp/g .[234,235] name[235,239] ([239,240] string[240,243|241,242]="x" )[243,244] ?[245,246] `[247,248] template[248,257] ${[257,259] name[259,260] }[260,261] template[261,261] `[261,262] :[263,264] null[265,269] ;[269,270] end=271
```

## parses: tree

```
Program[0,271] sourceType="module"
  body[0]: ImportDeclaration[0,24]
    specifiers: ImportSpecifier[9,10]
      imported: Identifier[9,10] name="a"
      local: Identifier[9,10] name="a"
    source: Literal[18,23] value="./a" raw="\"./a\""
  body[1]: ExportNamedDeclaration[25,58]
    declaration: VariableDeclaration[32,58] kind="const"
      declarations: VariableDeclarator[38,57]
        id: Identifier[38,39] name="b"
        init: ConditionalExpression[42,57]
          test: BinaryExpression[42,47] operator="<"
            left: Identifier[42,43] name="a"
            right: Literal[46,47] value=1 raw="1"
          consequent: Identifier[51,52] name="a"
          alternate: Literal[56,57] value=2 raw="2"
  body[2]: FunctionDeclaration[59,106]
    id: Identifier[68,69] name="c"
    params[0]: AssignmentPattern[70,75]
      left: Identifier[70,71] name="d"
      right: Literal[74,75] value=1 raw="1"
    params[1]: RestElement[77,81]
      argument: Identifier[80,81] name="e"
    body: BlockStatement[83,106]
      body: ReturnStatement[86,104]
        argument: ConditionalExpression[93,103]
          test: Identifier[93,94] name="d"
          consequent: Identifier[97,98] name="e"
          alternate: ArrayExpression[101,103]
  body[3]: ClassDeclaration[107,173]
    id: Identifier[113,114] name="F"
    superClass: Identifier[123,124] name="G"
    body: ClassBody[125,173]
      body[0]: PropertyDefinition[128,142] static
        key: PrivateIdentifier[135,137] name="h"
        value: Literal[140,141] value=1 raw="1"
      body[1]: MethodDefinition[144,171] kind="get"
        key: Identifier[148,149] name="i"
        value: FunctionExpression[149,171]
          body: BlockStatement[152,171]
            body: ReturnStatement[156,168]
              argument: MemberExpression[163,167]
                object: Identifier[163,164] name="F"
                property: PrivateIdentifier[165,167] name="h"
  body[4]: LabeledStatement[174,214]
    label: Identifier[174,179] name="label"
    body: ForOfStatement[181,214]
      left: VariableDeclaration[186,193] kind="const"
        declarations: VariableDeclarator[192,193]
          id: Identifier[192,193] name="j"
      right: ArrayExpression[197,200]
        elements: Literal[198,199] value=1 raw="1"
      body: BreakStatement[202,214]
        label: Identifier[208,213] name="label"
  body[5]: VariableDeclaration[215,270] kind="const"
    declarations: VariableDeclarator[221,269]
      id: Identifier[221,222] name="k"
      init: ConditionalExpression[225,269]
        test: CallExpression[225,244]
          callee: MemberExpression[225,239]
            object: Literal[225,234] raw="/regexp/g"
            property: Identifier[235,239] name="test"
          arguments: Literal[240,243] value="x" raw="\"x\""
        consequent: TemplateLiteral[247,262]
          quasis[0]: TemplateElement[248,257] value={"raw":"template ","cooked":"template "}
          quasis[1]: TemplateElement[261,261] value={"raw":"","cooked":""} tail
          expressions: Identifier[259,260] name="a"
        alternate: Literal[265,269] raw="null"
```

## prints {"mode":"beautify"}: code

```
import { a } from "./a";
export const b = a < 1 ? a : 2;
function c(d = 1, ...e) {
  return d ? e : [];
}
class F extends G {
  static #h=1;
  get i() {
    return F.#h;
  }
}
label: for (const j of [1]) break label;
const k = /regexp/g.test("x") ? `template ${a}` : null;
```

## prints {"mode":"minify"}: code

```
import{a}from"./a";export const b=a<1?a:2;function c(d=1,...e){return d?e:[]}class F extends G{static#h=1;get i(){return F.#h}}label:for(const j of[1])break label;const k=/regexp/g.test("x")?`template ${a}`:null;
```

## prints {"mode":"copy"}: code

```
import { a } from "./a";
export const b = a < 1 ? (a) : 2;
function c(d = 1, ...e) {
	return d ? e : [];
}
class F extends G {
	static #h = 1;
	get i() {
		return F.#h;
	}
}
label: for (const j of [1]) break label;
const k = /regexp/g.test("x") ? `template ${a}` : null;

```

## writes TypeScript's nodes: tree

```
Program[0,271] sourceType="module"
  body[0]: ImportDeclaration[0,24] importKind="value"
    specifiers: ImportSpecifier[9,10] importKind="value"
      imported: Identifier[9,10] name="a"
      local: Identifier[9,10] name="a"
    source: Literal[18,23] value="./a" raw="\"./a\""
  body[1]: ExportNamedDeclaration[25,58] exportKind="value"
    declaration: VariableDeclaration[32,58] kind="const"
      declarations: VariableDeclarator[38,57]
        id: Identifier[38,39] name="b"
        init: ConditionalExpression[42,57]
          test: BinaryExpression[42,47] operator="<"
            left: Identifier[42,43] name="a"
            right: Literal[46,47] value=1 raw="1"
          consequent: Identifier[51,52] name="a"
          alternate: Literal[56,57] value=2 raw="2"
  body[2]: FunctionDeclaration[59,106]
    id: Identifier[68,69] name="c"
    params[0]: AssignmentPattern[70,75]
      left: Identifier[70,71] name="d"
      right: Literal[74,75] value=1 raw="1"
    params[1]: RestElement[77,81]
      argument: Identifier[80,81] name="e"
    body: BlockStatement[83,106]
      body: ReturnStatement[86,104]
        argument: ConditionalExpression[93,103]
          test: Identifier[93,94] name="d"
          consequent: Identifier[97,98] name="e"
          alternate: ArrayExpression[101,103]
  body[3]: ClassDeclaration[107,173]
    id: Identifier[113,114] name="F"
    superClass: Identifier[123,124] name="G"
    body: ClassBody[125,173]
      body[0]: PropertyDefinition[128,142] static
        key: PrivateIdentifier[135,137] name="h"
        value: Literal[140,141] value=1 raw="1"
      body[1]: MethodDefinition[144,171] kind="get"
        key: Identifier[148,149] name="i"
        value: FunctionExpression[149,171]
          body: BlockStatement[152,171]
            body: ReturnStatement[156,168]
              argument: MemberExpression[163,167]
                object: Identifier[163,164] name="F"
                property: PrivateIdentifier[165,167] name="h"
  body[4]: LabeledStatement[174,214]
    label: Identifier[174,179] name="label"
    body: ForOfStatement[181,214]
      left: VariableDeclaration[186,193] kind="const"
        declarations: VariableDeclarator[192,193]
          id: Identifier[192,193] name="j"
      right: ArrayExpression[197,200]
        elements: Literal[198,199] value=1 raw="1"
      body: BreakStatement[202,214]
        label: Identifier[208,213] name="label"
  body[5]: VariableDeclaration[215,270] kind="const"
    declarations: VariableDeclarator[221,269]
      id: Identifier[221,222] name="k"
      init: ConditionalExpression[225,269]
        test: CallExpression[225,244]
          callee: MemberExpression[225,239]
            object: Literal[225,234] raw="/regexp/g"
            property: Identifier[235,239] name="test"
          arguments: Literal[240,243] value="x" raw="\"x\""
        consequent: TemplateLiteral[247,262]
          quasis[0]: TemplateElement[248,257] value={"raw":"template ","cooked":"template "}
          quasis[1]: TemplateElement[261,261] value={"raw":"","cooked":""} tail
          expressions: Identifier[259,260] name="a"
        alternate: Literal[265,269] raw="null"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
import { a } from "./a";
export const b = a < 1 ? a : 2;
function c(d = 1, ...e) {
  return d ? e : [];
}
class F extends G {
  static #h = 1;
  get i() {
    return F.#h;
  }
}
label: for (const j of [1]) break label;
const k = /regexp/g.test("x") ? `template ${a}` : null;
```

## prints {"typescript":true,"mode":"minify"}: code

```
import{a}from"./a";export const b=a<1?a:2;function c(d=1,...e){return d?e:[]}class F extends G{static#h=1;get i(){return F.#h}}label:for(const j of[1])break label;const k=/regexp/g.test("x")?`template ${a}`:null;
```
