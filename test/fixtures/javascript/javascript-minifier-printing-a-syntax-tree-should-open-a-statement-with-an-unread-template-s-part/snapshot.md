## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[11,22] ([22,23] {[23,24] name[25,26] :[26,27] name[28,29] ,[29,30] ...[31,34] name[34,35] }[36,37] =[38,39] {[40,41] }[41,42] )[42,43] {[44,45] if[48,50] ([51,52] name[52,53] ([53,54] )[54,55] )[55,56] return[57,63] ;[63,64] `[67,68] template[68,69] ${[69,71] void[71,75] function[76,84] ([85,86] )[86,87] {[88,89] if[93,95] ([96,97] name[97,98] ([98,99] )[99,100] )[100,101] return[102,108] ;[108,109] name[113,114] ([114,115] )[115,116] ;[116,117] }[120,121] ([121,122] )[122,123] }[123,124] template[124,124] `[124,125] ;[125,126] }[128,129] }[130,131] function[132,140] name[141,142] ([142,143] )[143,144] {[145,146] if[148,150] ([151,152] name[152,153] ([153,154] )[154,155] )[155,156] return[157,163] ;[163,164] `[166,167] template[167,167] ${[167,169] typeof[169,175] function[176,184] ([185,186] )[186,187] {[188,189] if[192,194] ([195,196] name[196,197] ([197,198] )[198,199] )[199,200] return[201,207] ;[207,208] name[211,212] ([212,213] )[213,214] ;[214,215] }[217,218] ([218,219] )[219,220] }[220,221] template[221,221] ${[221,223] name[223,224] ([224,225] )[225,226] }[226,227] template[227,227] `[227,228] ;[228,229] }[230,231] function[232,240] name[241,242] ([242,243] )[243,244] {[245,246] if[248,250] ([251,252] name[252,253] ([253,254] )[254,255] )[255,256] return[257,263] ;[263,264] `[266,267] template[267,267] ${[267,269] void[269,273] {[274,275] name[276,277] :[277,278] name[279,280] ([280,281] )[281,282] }[283,284] .[284,285] name[285,286] }[286,287] template[287,287] `[287,288] ;[288,289] }[290,291] function[292,300] name[301,302] ([302,303] )[303,304] {[305,306] if[308,310] ([311,312] name[312,313] ([313,314] )[314,315] )[315,316] return[317,323] ;[323,324] `[326,327] template[327,327] ${[327,329] void[329,333] class[334,339] {[340,341] name[344,350] {[351,352] name[356,357] ([357,358] )[358,359] ;[359,360] }[363,364] }[366,367] }[367,368] template[368,368] `[368,369] ;[369,370] }[371,372] new[373,376] name[377,378] ([378,379] )[379,380] ;[380,381] name[382,383] ([383,384] )[384,385] ;[385,386] name[387,388] ([388,389] )[389,390] ;[390,391] name[392,393] ([393,394] )[394,395] ;[395,396] end=397
```

## parses: tree

```
Program[0,397] sourceType="module"
  body[0]: ClassDeclaration[0,131]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,131]
      body: MethodDefinition[11,129] kind="constructor"
        key: Identifier[11,22] name="constructor"
        value: FunctionExpression[22,129]
          params: AssignmentPattern[23,42]
            left: ObjectPattern[23,37]
              properties[0]: Property[25,29] kind="init"
                key: Identifier[25,26] name="a"
                value: Identifier[28,29] name="p"
              properties[1]: RestElement[31,35]
                argument: Identifier[34,35] name="q"
            right: ObjectExpression[40,42]
          body: BlockStatement[44,129]
            body[0]: IfStatement[48,64]
              test: CallExpression[52,55]
                callee: Identifier[52,53] name="g"
              consequent: ReturnStatement[57,64]
            body[1]: ExpressionStatement[67,126]
              expression: TemplateLiteral[67,125]
                quasis[0]: TemplateElement[68,69] value={"raw":"a","cooked":"a"}
                quasis[1]: TemplateElement[124,124] value={"raw":"","cooked":""} tail
                expressions: UnaryExpression[71,123] prefix operator="void"
                  argument: CallExpression[76,123]
                    callee: FunctionExpression[76,121]
                      body: BlockStatement[88,121]
                        body[0]: IfStatement[93,109]
                          test: CallExpression[97,100]
                            callee: Identifier[97,98] name="h"
                          consequent: ReturnStatement[102,109]
                        body[1]: ExpressionStatement[113,117]
                          expression: CallExpression[113,116]
                            callee: Identifier[113,114] name="g"
  body[1]: FunctionDeclaration[132,231]
    id: Identifier[141,142] name="b"
    body: BlockStatement[145,231]
      body[0]: IfStatement[148,164]
        test: CallExpression[152,155]
          callee: Identifier[152,153] name="g"
        consequent: ReturnStatement[157,164]
      body[1]: ExpressionStatement[166,229]
        expression: TemplateLiteral[166,228]
          quasis[0]: TemplateElement[167,167] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[221,221] value={"raw":"","cooked":""}
          quasis[2]: TemplateElement[227,227] value={"raw":"","cooked":""} tail
          expressions[0]: UnaryExpression[169,220] prefix operator="typeof"
            argument: CallExpression[176,220]
              callee: FunctionExpression[176,218]
                body: BlockStatement[188,218]
                  body[0]: IfStatement[192,208]
                    test: CallExpression[196,199]
                      callee: Identifier[196,197] name="h"
                    consequent: ReturnStatement[201,208]
                  body[1]: ExpressionStatement[211,215]
                    expression: CallExpression[211,214]
                      callee: Identifier[211,212] name="g"
          expressions[1]: CallExpression[223,226]
            callee: Identifier[223,224] name="g"
  body[2]: FunctionDeclaration[232,291]
    id: Identifier[241,242] name="c"
    body: BlockStatement[245,291]
      body[0]: IfStatement[248,264]
        test: CallExpression[252,255]
          callee: Identifier[252,253] name="g"
        consequent: ReturnStatement[257,264]
      body[1]: ExpressionStatement[266,289]
        expression: TemplateLiteral[266,288]
          quasis[0]: TemplateElement[267,267] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[287,287] value={"raw":"","cooked":""} tail
          expressions: UnaryExpression[269,286] prefix operator="void"
            argument: MemberExpression[274,286]
              object: ObjectExpression[274,284]
                properties: Property[276,282] kind="init"
                  key: Identifier[276,277] name="a"
                  value: CallExpression[279,282]
                    callee: Identifier[279,280] name="g"
              property: Identifier[285,286] name="b"
  body[3]: FunctionDeclaration[292,372]
    id: Identifier[301,302] name="d"
    body: BlockStatement[305,372]
      body[0]: IfStatement[308,324]
        test: CallExpression[312,315]
          callee: Identifier[312,313] name="g"
        consequent: ReturnStatement[317,324]
      body[1]: ExpressionStatement[326,370]
        expression: TemplateLiteral[326,369]
          quasis[0]: TemplateElement[327,327] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[368,368] value={"raw":"","cooked":""} tail
          expressions: UnaryExpression[329,367] prefix operator="void"
            argument: ClassExpression[334,367]
              body: ClassBody[340,367]
                body: StaticBlock[344,364]
                  body: ExpressionStatement[356,360]
                    expression: CallExpression[356,359]
                      callee: Identifier[356,357] name="g"
  body[4]: ExpressionStatement[373,381]
    expression: NewExpression[373,380]
      callee: Identifier[377,378] name="A"
  body[5]: ExpressionStatement[382,386]
    expression: CallExpression[382,385]
      callee: Identifier[382,383] name="b"
  body[6]: ExpressionStatement[387,391]
    expression: CallExpression[387,390]
      callee: Identifier[387,388] name="c"
  body[7]: ExpressionStatement[392,396]
    expression: CallExpression[392,395]
      callee: Identifier[392,393] name="d"
```

## prints {"mode":"beautify"}: code

```
class A {
  constructor({ a: p, ...q } = {}) {
    if (g()) return;
    `a${void function () {
      if (h()) return;
      g();
    }()}`;
  }
}
function b() {
  if (g()) return;
  `${typeof function () {
    if (h()) return;
    g();
  }()}${g()}`;
}
function c() {
  if (g()) return;
  `${void { a: g() }.b}`;
}
function d() {
  if (g()) return;
  `${void class {
    static {
      g();
    }
  }}`;
}
new A();
b();
c();
d();
```

## prints {"mode":"minify"}: code

```
class A{constructor({a:p,...q}={}){if(g())return;`a${void function(){if(h())return;g()}()}`}}function b(){if(g())return;`${typeof function(){if(h())return;g()}()}${g()}`}function c(){if(g())return;`${void{a:g()}.b}`}function d(){if(g())return;`${void class{static{g()}}}`}new A;b();c();d();
```

## prints {"mode":"copy"}: code

```
class A {
	constructor({ a: p, ...q } = {}) {
		if (g()) return;
		`a${void function () {
			if (h()) return;
			g();
		}()}`;
	}
}
function b() {
	if (g()) return;
	`${typeof function () {
		if (h()) return;
		g();
	}()}${g()}`;
}
function c() {
	if (g()) return;
	`${void { a: g() }.b}`;
}
function d() {
	if (g()) return;
	`${void class {
		static {
			g();
		}
	}}`;
}
new A();
b();
c();
d();

```
