## tokenizes: tokens

```
const[0,5] name[6,8] =[9,10] name[11,12] =>[13,15] name[16,17] ;[17,18] name[19,26] .[26,27] name[27,30] ([30,31] name[31,33] ([33,34] num[34,35] ,[35,36] name[37,44] .[44,45] name[45,48] ([48,49] num[49,50] )[50,51] )[51,52] ,[52,53] name[54,56] ([56,57] num[57,58] ,[58,59] num[60,61] )[61,62] )[62,63] ;[63,64] name[65,72] .[72,73] name[73,76] ([76,77] name[77,79] ([79,80] num[80,81] ,[81,82] name[83,90] .[90,91] name[91,94] ([94,95] string[95,102|96,101]="first" )[102,103] ,[103,104] name[105,112] .[112,113] name[113,116] ([116,117] string[117,125|118,124]="second" )[125,126] )[126,127] )[127,128] ;[128,129] name[130,133] name[134,139] =[140,141] num[142,143] ;[143,144] name[145,152] .[152,153] name[153,156] ([156,157] name[157,159] ([159,160] name[160,165] ,[165,166] name[167,172] =[173,174] num[175,176] )[176,177] ,[177,178] name[179,184] )[184,185] ;[185,186] function[187,195] name[196,202] ([202,203] name[203,209] )[209,210] {[211,212] return[214,220] name[221,223] ([223,224] ...[224,227] name[227,233] )[233,234] ;[234,235] }[236,237] name[238,245] .[245,246] name[246,249] ([249,250] name[250,256] ([256,257] [[257,258] num[258,260] ,[260,261] name[262,269] .[269,270] name[270,273] ([273,274] string[274,282|275,281]="spread" )[282,283] ][283,284] )[284,285] )[285,286] ;[286,287] name[288,295] .[295,296] name[296,299] ([299,300] name[300,306] ([306,307] [[307,308] num[308,310] ][310,311] )[311,312] )[312,313] ;[313,314] end=315
```

## parses: tree

```
Program[0,315] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[11,17] expression
        params: Identifier[11,12] name="x"
        body: Identifier[16,17] name="x"
  body[1]: ExpressionStatement[19,64]
    expression: CallExpression[19,63]
      callee: MemberExpression[19,30]
        object: Identifier[19,26] name="console"
        property: Identifier[27,30] name="log"
      arguments[0]: CallExpression[31,52]
        callee: Identifier[31,33] name="id"
        arguments[0]: Literal[34,35] value=1 raw="1"
        arguments[1]: CallExpression[37,51]
          callee: MemberExpression[37,48]
            object: Identifier[37,44] name="console"
            property: Identifier[45,48] name="log"
          arguments: Literal[49,50] value=2 raw="2"
      arguments[1]: CallExpression[54,62]
        callee: Identifier[54,56] name="id"
        arguments[0]: Literal[57,58] value=3 raw="3"
        arguments[1]: Literal[60,61] value=4 raw="4"
  body[2]: ExpressionStatement[65,129]
    expression: CallExpression[65,128]
      callee: MemberExpression[65,76]
        object: Identifier[65,72] name="console"
        property: Identifier[73,76] name="log"
      arguments: CallExpression[77,127]
        callee: Identifier[77,79] name="id"
        arguments[0]: Literal[80,81] value=7 raw="7"
        arguments[1]: CallExpression[83,103]
          callee: MemberExpression[83,94]
            object: Identifier[83,90] name="console"
            property: Identifier[91,94] name="log"
          arguments: Literal[95,102] value="first" raw="\"first\""
        arguments[2]: CallExpression[105,126]
          callee: MemberExpression[105,116]
            object: Identifier[105,112] name="console"
            property: Identifier[113,116] name="log"
          arguments: Literal[117,125] value="second" raw="\"second\""
  body[3]: VariableDeclaration[130,144] kind="let"
    declarations: VariableDeclarator[134,143]
      id: Identifier[134,139] name="value"
      init: Literal[142,143] value=8 raw="8"
  body[4]: ExpressionStatement[145,186]
    expression: CallExpression[145,185]
      callee: MemberExpression[145,156]
        object: Identifier[145,152] name="console"
        property: Identifier[153,156] name="log"
      arguments[0]: CallExpression[157,177]
        callee: Identifier[157,159] name="id"
        arguments[0]: Identifier[160,165] name="value"
        arguments[1]: AssignmentExpression[167,176] operator="="
          left: Identifier[167,172] name="value"
          right: Literal[175,176] value=9 raw="9"
      arguments[1]: Identifier[179,184] name="value"
  body[5]: FunctionDeclaration[187,237]
    id: Identifier[196,202] name="spread"
    params: Identifier[203,209] name="values"
    body: BlockStatement[211,237]
      body: ReturnStatement[214,235]
        argument: CallExpression[221,234]
          callee: Identifier[221,223] name="id"
          arguments: SpreadElement[224,233]
            argument: Identifier[227,233] name="values"
  body[6]: ExpressionStatement[238,287]
    expression: CallExpression[238,286]
      callee: MemberExpression[238,249]
        object: Identifier[238,245] name="console"
        property: Identifier[246,249] name="log"
      arguments: CallExpression[250,285]
        callee: Identifier[250,256] name="spread"
        arguments: ArrayExpression[257,284]
          elements[0]: Literal[258,260] value=10 raw="10"
          elements[1]: CallExpression[262,283]
            callee: MemberExpression[262,273]
              object: Identifier[262,269] name="console"
              property: Identifier[270,273] name="log"
            arguments: Literal[274,282] value="spread" raw="\"spread\""
  body[7]: ExpressionStatement[288,314]
    expression: CallExpression[288,313]
      callee: MemberExpression[288,299]
        object: Identifier[288,295] name="console"
        property: Identifier[296,299] name="log"
      arguments: CallExpression[300,312]
        callee: Identifier[300,306] name="spread"
        arguments: ArrayExpression[307,311]
          elements: Literal[308,310] value=11 raw="11"
```

## prints {"mode":"beautify"}: code

```
const id = (x) => x;
console.log(id(1, console.log(2)), id(3, 4));
console.log(id(7, console.log("first"), console.log("second")));
let value = 8;
console.log(id(value, value = 9), value);
function spread(values) {
  return id(...values);
}
console.log(spread([10, console.log("spread")]));
console.log(spread([11]));
```

## prints {"mode":"minify"}: code

```
const id=x=>x;console.log(id(1,console.log(2)),id(3,4));console.log(id(7,console.log("first"),console.log("second")));let value=8;console.log(id(value,value=9),value);function spread(values){return id(...values)}console.log(spread([10,console.log("spread")]));console.log(spread([11]));
```

## prints {"mode":"minify","compress":{"defaults":false,"inline":true,"reduce_vars":true,"unused":true,"toplevel":true},"mangle":false}: code

```
let id=x=>x;console.log((console.log(2),1),3);console.log((console.log("first"),console.log("second"),7));let value=8;console.log(id(value,value=9),value);function spread(values){return id(...values)}console.log(spread([10,console.log("spread")]));console.log(spread([11]));
```

## prints {"mode":"minify","compress":{"defaults":false,"inline":true,"reduce_vars":true,"unused":true,"toplevel":true},"mangle":true}: code

```
let id=o=>o;console.log((console.log(2),1),3);console.log((console.log("first"),console.log("second"),7));let value=8;console.log(id(value,value=9),value);function spread(o){return id(...o)}console.log(spread([10,console.log("spread")]));console.log(spread([11]));
```

## prints {"mode":"copy"}: code

```
const id = x => x;
console.log(id(1, console.log(2)), id(3, 4));
console.log(id(7, console.log("first"), console.log("second")));
let value = 8;
console.log(id(value, value = 9), value);
function spread(values) {
	return id(...values);
}
console.log(spread([10, console.log("spread")]));
console.log(spread([11]));

```
