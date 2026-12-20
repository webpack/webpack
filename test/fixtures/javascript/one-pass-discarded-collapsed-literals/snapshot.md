## tokenizes: tokens

```
function[0,8] name[9,20] ([20,21] )[21,22] {[23,24] name[26,29] name[30,31] =[32,33] string[34,42|35,41]="metric" ;[42,43] name[45,48] name[49,50] =[51,52] {[53,54] [[55,56] `[56,57] template[57,57] ${[57,59] name[59,60] }[60,61] template[61,63] `[63,64] ][64,65] :[65,66] num[67,68] ,[68,69] [[70,71] `[71,72] template[72,72] ${[72,74] name[74,75] }[75,76] template[76,78] `[78,79] ][79,80] :[80,81] num[82,83] }[84,85] ;[85,86] void[88,92] name[93,94] ;[94,95] return[97,103] num[104,105] ;[105,106] }[107,108] name[109,116] .[116,117] name[117,120] ([120,121] name[121,132] ([132,133] )[133,134] )[134,135] ;[135,136] function[137,145] name[146,155] ([155,156] )[156,157] {[158,159] name[161,164] name[165,166] =[167,168] string[169,176|170,175]="array" ;[176,177] name[179,182] name[183,184] =[185,186] [[187,188] name[188,189] ][189,190] ;[190,191] void[193,197] name[198,199] ;[199,200] return[202,208] num[209,210] ;[210,211] }[212,213] name[214,221] .[221,222] name[222,225] ([225,226] name[226,235] ([235,236] )[236,237] )[237,238] ;[238,239] end=240
```

## parses: tree

```
Program[0,240] sourceType="module"
  body[0]: FunctionDeclaration[0,108]
    id: Identifier[9,20] name="makeLiteral"
    body: BlockStatement[23,108]
      body[0]: VariableDeclaration[26,43] kind="let"
        declarations: VariableDeclarator[30,42]
          id: Identifier[30,31] name="p"
          init: Literal[34,42] value="metric" raw="\"metric\""
      body[1]: VariableDeclaration[45,86] kind="let"
        declarations: VariableDeclarator[49,85]
          id: Identifier[49,50] name="t"
          init: ObjectExpression[53,85]
            properties[0]: Property[55,68] computed kind="init"
              key: TemplateLiteral[56,64]
                quasis[0]: TemplateElement[57,57] value={"raw":"","cooked":""}
                quasis[1]: TemplateElement[61,63] value={"raw":"_x","cooked":"_x"} tail
                expressions: Identifier[59,60] name="p"
              value: Literal[67,68] value=0 raw="0"
            properties[1]: Property[70,83] computed kind="init"
              key: TemplateLiteral[71,79]
                quasis[0]: TemplateElement[72,72] value={"raw":"","cooked":""}
                quasis[1]: TemplateElement[76,78] value={"raw":"_y","cooked":"_y"} tail
                expressions: Identifier[74,75] name="p"
              value: Literal[82,83] value=0 raw="0"
      body[2]: ExpressionStatement[88,95]
        expression: UnaryExpression[88,94] prefix operator="void"
          argument: Identifier[93,94] name="t"
      body[3]: ReturnStatement[97,106]
        argument: Literal[104,105] value=1 raw="1"
  body[1]: ExpressionStatement[109,136]
    expression: CallExpression[109,135]
      callee: MemberExpression[109,120]
        object: Identifier[109,116] name="console"
        property: Identifier[117,120] name="log"
      arguments: CallExpression[121,134]
        callee: Identifier[121,132] name="makeLiteral"
  body[2]: FunctionDeclaration[137,213]
    id: Identifier[146,155] name="makeArray"
    body: BlockStatement[158,213]
      body[0]: VariableDeclaration[161,177] kind="let"
        declarations: VariableDeclarator[165,176]
          id: Identifier[165,166] name="p"
          init: Literal[169,176] value="array" raw="\"array\""
      body[1]: VariableDeclaration[179,191] kind="let"
        declarations: VariableDeclarator[183,190]
          id: Identifier[183,184] name="t"
          init: ArrayExpression[187,190]
            elements: Identifier[188,189] name="p"
      body[2]: ExpressionStatement[193,200]
        expression: UnaryExpression[193,199] prefix operator="void"
          argument: Identifier[198,199] name="t"
      body[3]: ReturnStatement[202,211]
        argument: Literal[209,210] value=2 raw="2"
  body[3]: ExpressionStatement[214,239]
    expression: CallExpression[214,238]
      callee: MemberExpression[214,225]
        object: Identifier[214,221] name="console"
        property: Identifier[222,225] name="log"
      arguments: CallExpression[226,237]
        callee: Identifier[226,235] name="makeArray"
```

## prints {"mode":"beautify"}: code

```
function makeLiteral() {
  let p = "metric";
  let t = { [`${p}_x`]: 0, [`${p}_y`]: 0 };
  void t;
  return 1;
}
console.log(makeLiteral());
function makeArray() {
  let p = "array";
  let t = [p];
  void t;
  return 2;
}
console.log(makeArray());
```

## prints {"mode":"minify"}: code

```
function makeLiteral(){let p="metric";let t={[`${p}_x`]:0,[`${p}_y`]:0};void t;return 1}console.log(makeLiteral());function makeArray(){let p="array";let t=[p];void t;return 2}console.log(makeArray());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function makeLiteral(){return 1}console.log(makeLiteral());function makeArray(){return 2}console.log(makeArray());
```

## prints {"mode":"copy"}: code

```
function makeLiteral() {
	let p = "metric";
	let t = { [`${p}_x`]: 0, [`${p}_y`]: 0 };
	void t;
	return 1;
}
console.log(makeLiteral());
function makeArray() {
	let p = "array";
	let t = [p];
	void t;
	return 2;
}
console.log(makeArray());

```
