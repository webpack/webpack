## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] function[15,23] name[24,25] ([25,26] name[26,27] )[27,28] {[29,30] var[32,35] name[36,37] ;[37,38] function[40,48] name[49,50] ([50,51] )[51,52] {[53,54] return[57,63] ([64,65] name[65,66] =[67,68] ([69,70] num[70,71] ,[71,72] name[73,74] &&[75,77] ([78,79] name[79,83] .[83,84] name[84,88] ([88,89] num[89,90] )[90,91] ,[91,92] num[93,94] )[94,95] )[95,96] )[96,97] ;[97,98] }[100,101] var[103,106] name[107,108] =[109,110] name[111,112] ([112,113] )[113,114] ;[114,115] return[117,123] name[124,125] ;[125,126] }[127,128] function[129,137] name[138,139] ([139,140] )[140,141] {[142,143] var[145,148] name[149,150] ;[150,151] function[153,161] name[162,163] ([163,164] )[164,165] {[166,167] return[170,176] ([177,178] name[178,179] =[180,181] ([182,183] name[183,187] .[187,188] name[188,192] ([192,193] num[193,194] )[194,195] ,[195,196] num[197,198] )[198,199] )[199,200] ;[200,201] }[203,204] return[206,212] [[213,214] ][214,215] .[215,216] name[216,222] ([222,223] name[223,224] ([224,225] )[225,226] )[226,227] .[227,228] name[228,234] ;[234,235] }[236,237] name[238,245] .[245,246] name[246,249] ([249,250] name[250,251] ([251,252] num[252,253] )[253,254] ,[254,255] name[256,257] ([257,258] num[258,259] )[259,260] ,[260,261] name[262,263] ([263,264] )[264,265] ,[265,266] name[267,271] )[271,272] ;[272,273] end=274
```

## parses: tree

```
Program[0,274] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: FunctionDeclaration[15,128]
    id: Identifier[24,25] name="f"
    params: Identifier[26,27] name="a"
    body: BlockStatement[29,128]
      body[0]: VariableDeclaration[32,38] kind="var"
        declarations: VariableDeclarator[36,37]
          id: Identifier[36,37] name="c"
      body[1]: FunctionDeclaration[40,101]
        id: Identifier[49,50] name="g"
        body: BlockStatement[53,101]
          body: ReturnStatement[57,98]
            argument: AssignmentExpression[65,96] operator="="
              left: Identifier[65,66] name="c"
              right: SequenceExpression[70,95]
                expressions[0]: Literal[70,71] value=0 raw="0"
                expressions[1]: LogicalExpression[73,95] operator="&&"
                  left: Identifier[73,74] name="a"
                  right: SequenceExpression[79,94]
                    expressions[0]: CallExpression[79,91]
                      callee: MemberExpression[79,88]
                        object: Identifier[79,83] name="seen"
                        property: Identifier[84,88] name="push"
                      arguments: Literal[89,90] value=1 raw="1"
                    expressions[1]: Literal[93,94] value=4 raw="4"
      body[2]: VariableDeclaration[103,115] kind="var"
        declarations: VariableDeclarator[107,114]
          id: Identifier[107,108] name="b"
          init: CallExpression[111,114]
            callee: Identifier[111,112] name="g"
      body[3]: ReturnStatement[117,126]
        argument: Identifier[124,125] name="b"
  body[2]: FunctionDeclaration[129,237]
    id: Identifier[138,139] name="h"
    body: BlockStatement[142,237]
      body[0]: VariableDeclaration[145,151] kind="var"
        declarations: VariableDeclarator[149,150]
          id: Identifier[149,150] name="c"
      body[1]: FunctionDeclaration[153,204]
        id: Identifier[162,163] name="g"
        body: BlockStatement[166,204]
          body: ReturnStatement[170,201]
            argument: AssignmentExpression[178,199] operator="="
              left: Identifier[178,179] name="c"
              right: SequenceExpression[183,198]
                expressions[0]: CallExpression[183,195]
                  callee: MemberExpression[183,192]
                    object: Identifier[183,187] name="seen"
                    property: Identifier[188,192] name="push"
                  arguments: Literal[193,194] value=2 raw="2"
                expressions[1]: Literal[197,198] value=5 raw="5"
      body[2]: ReturnStatement[206,235]
        argument: MemberExpression[213,234]
          object: CallExpression[213,227]
            callee: MemberExpression[213,222]
              object: ArrayExpression[213,215]
              property: Identifier[216,222] name="concat"
            arguments: CallExpression[223,226]
              callee: Identifier[223,224] name="g"
          property: Identifier[228,234] name="length"
  body[3]: ExpressionStatement[238,273]
    expression: CallExpression[238,272]
      callee: MemberExpression[238,249]
        object: Identifier[238,245] name="console"
        property: Identifier[246,249] name="log"
      arguments[0]: CallExpression[250,254]
        callee: Identifier[250,251] name="f"
        arguments: Literal[252,253] value=1 raw="1"
      arguments[1]: CallExpression[256,260]
        callee: Identifier[256,257] name="f"
        arguments: Literal[258,259] value=0 raw="0"
      arguments[2]: CallExpression[262,265]
        callee: Identifier[262,263] name="h"
      arguments[3]: Identifier[267,271] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function f(a) {
  var c;
  function g() {
    return c = (0, a && (seen.push(1), 4));
  }
  var b = g();
  return b;
}
function h() {
  var c;
  function g() {
    return c = (seen.push(2), 5);
  }
  return [].concat(g()).length;
}
console.log(f(1), f(0), h(), seen);
```

## prints {"mode":"minify"}: code

```
var seen=[];function f(a){var c;function g(){return c=(0,a&&(seen.push(1),4))}var b=g();return b}function h(){var c;function g(){return c=(seen.push(2),5)}return[].concat(g()).length}console.log(f(1),f(0),h(),seen);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[];function f(a){return(0,a&&(seen.push(1),4))}function h(){return[].concat((seen.push(2),5)).length}console.log(f(1),f(0),h(),seen);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var seen=[];function f(n){return(0,n&&(seen.push(1),4))}function h(){return[].concat((seen.push(2),5)).length}console.log(f(1),f(0),h(),seen);
```

## prints {"mode":"copy"}: code

```
var seen = [];
function f(a) {
	var c;
	function g() {
		return (c = (0, a && (seen.push(1), 4)));
	}
	var b = g();
	return b;
}
function h() {
	var c;
	function g() {
		return (c = (seen.push(2), 5));
	}
	return [].concat(g()).length;
}
console.log(f(1), f(0), h(), seen);

```
