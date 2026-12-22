## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] name[26,31] :[31,32] {[33,34] const[37,42] name[43,48] =[49,50] name[51,56] .[56,57] name[57,63] ;[63,64] if[67,69] ([70,71] typeof[71,77] name[78,83] ==/!=/===/!==[84,87] string[88,96|89,95]="string" &&[97,99] false[100,105] )[105,106] break[107,112] name[113,118] ;[118,119] name[122,129] .[129,130] name[130,133] ([133,134] name[134,139] ,[139,140] name[141,146] +/-[147,148] num[149,150] )[150,151] ;[151,152] }[154,155] name[157,164] .[164,165] name[165,168] ([168,169] string[169,179|170,178]="rendered" )[179,180] ;[180,181] }[182,183] name[184,190] ([190,191] [[191,192] num[192,193] ,[193,194] num[195,196] ][196,197] )[197,198] ;[198,199] name[200,206] ([206,207] [[207,208] ][208,209] )[209,210] ;[210,211] end=212
```

## parses: tree

```
Program[0,212] sourceType="module"
  body[0]: FunctionDeclaration[0,183]
    id: Identifier[9,15] name="render"
    params: Identifier[16,21] name="items"
    body: BlockStatement[23,183]
      body[0]: LabeledStatement[26,155]
        label: Identifier[26,31] name="check"
        body: BlockStatement[33,155]
          body[0]: VariableDeclaration[37,64] kind="const"
            declarations: VariableDeclarator[43,63]
              id: Identifier[43,48] name="count"
              init: MemberExpression[51,63]
                object: Identifier[51,56] name="items"
                property: Identifier[57,63] name="length"
          body[1]: IfStatement[67,119]
            test: LogicalExpression[71,105] operator="&&"
              left: BinaryExpression[71,96] operator="==="
                left: UnaryExpression[71,83] prefix operator="typeof"
                  argument: Identifier[78,83] name="items"
                right: Literal[88,96] value="string" raw="\"string\""
              right: Literal[100,105] value=false raw="false"
            consequent: BreakStatement[107,119]
              label: Identifier[113,118] name="check"
          body[2]: ExpressionStatement[122,152]
            expression: CallExpression[122,151]
              callee: MemberExpression[122,133]
                object: Identifier[122,129] name="console"
                property: Identifier[130,133] name="log"
              arguments[0]: Identifier[134,139] name="count"
              arguments[1]: BinaryExpression[141,150] operator="+"
                left: Identifier[141,146] name="count"
                right: Literal[149,150] value=1 raw="1"
      body[1]: ExpressionStatement[157,181]
        expression: CallExpression[157,180]
          callee: MemberExpression[157,168]
            object: Identifier[157,164] name="console"
            property: Identifier[165,168] name="log"
          arguments: Literal[169,179] value="rendered" raw="\"rendered\""
  body[1]: ExpressionStatement[184,199]
    expression: CallExpression[184,198]
      callee: Identifier[184,190] name="render"
      arguments: ArrayExpression[191,197]
        elements[0]: Literal[192,193] value=1 raw="1"
        elements[1]: Literal[195,196] value=2 raw="2"
  body[2]: ExpressionStatement[200,211]
    expression: CallExpression[200,210]
      callee: Identifier[200,206] name="render"
      arguments: ArrayExpression[207,209]
```

## prints {"mode":"beautify"}: code

```
function render(items) {
  check: {
    const count = items.length;
    if (typeof items === "string" && false) break check;
    console.log(count, count + 1);
  }
  console.log("rendered");
}
render([1, 2]);
render([]);
```

## prints {"mode":"minify"}: code

```
function render(items){check:{const count=items.length;if(typeof items==="string"&&false)break check;console.log(count,count+1)}console.log("rendered")}render([1,2]);render([]);
```

## prints {"mode":"minify","compress":{"passes":2}}: code

```
function render(e){{let n=e.length;console.log(n,n+1)}console.log("rendered")}render([1,2]),render([]);
```

## prints {"mode":"copy"}: code

```
function render(items) {
	check: {
		const count = items.length;
		if (typeof items === "string" && false) break check;
		console.log(count, count + 1);
	}
	console.log("rendered");
}
render([1, 2]);
render([]);

```
