## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] var[15,18] name[19,20] =[21,22] num[23,24] ;[24,25] function[26,34] name[35,36] ([36,37] name[37,38] )[38,39] {[40,41] name[43,47] .[47,48] name[48,52] ([52,53] name[53,54] )[54,55] ;[55,56] return[58,64] name[65,66] ;[66,67] }[68,69] var[70,73] name[74,75] =[76,77] name[78,79] ([79,80] num[80,81] )[81,82] ?[83,84] num[85,86] &&[87,89] ([90,91] ([91,92] num[92,93] ,[93,94] +/-[95,96] num[96,97] )[97,98] ||[99,101] num[102,103] )[103,104] :[105,106] num[107,108] ;[108,109] var[110,113] name[114,115] =[116,117] name[118,119] ([119,120] num[120,121] )[121,122] ?[123,124] num[125,126] :[127,128] num[129,130] &&[131,133] ([134,135] ([135,136] num[136,137] ,[137,138] +/-[139,140] num[140,141] )[141,142] ||[143,145] num[146,147] )[147,148] ;[148,149] var[150,153] name[154,155] =[156,157] name[158,159] ([159,160] num[160,161] )[161,162] ?[163,164] num[165,166] &&[167,169] ([170,171] ([171,172] ([172,173] name[173,174] =[175,176] num[177,178] )[178,179] ,[179,180] +/-[181,182] num[182,183] )[183,184] ||[185,187] num[188,189] )[189,190] :[191,192] num[193,194] ;[194,195] name[196,203] .[203,204] name[204,207] ([207,208] name[208,209] ,[209,210] name[211,212] ,[212,213] name[214,215] ,[215,216] name[217,218] ,[218,219] name[220,224] )[224,225] ;[225,226] end=227
```

## parses: tree

```
Program[0,227] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: VariableDeclaration[15,25] kind="var"
    declarations: VariableDeclarator[19,24]
      id: Identifier[19,20] name="c"
      init: Literal[23,24] value=0 raw="0"
  body[2]: FunctionDeclaration[26,69]
    id: Identifier[35,36] name="f"
    params: Identifier[37,38] name="v"
    body: BlockStatement[40,69]
      body[0]: ExpressionStatement[43,56]
        expression: CallExpression[43,55]
          callee: MemberExpression[43,52]
            object: Identifier[43,47] name="seen"
            property: Identifier[48,52] name="push"
          arguments: Identifier[53,54] name="v"
      body[1]: ReturnStatement[58,67]
        argument: Identifier[65,66] name="v"
  body[3]: VariableDeclaration[70,109] kind="var"
    declarations: VariableDeclarator[74,108]
      id: Identifier[74,75] name="a"
      init: ConditionalExpression[78,108]
        test: CallExpression[78,82]
          callee: Identifier[78,79] name="f"
          arguments: Literal[80,81] value=1 raw="1"
        consequent: LogicalExpression[85,104] operator="&&"
          left: Literal[85,86] value=1 raw="1"
          right: LogicalExpression[91,103] operator="||"
            left: SequenceExpression[92,97]
              expressions[0]: Literal[92,93] value=0 raw="0"
              expressions[1]: UnaryExpression[95,97] prefix operator="-"
                argument: Literal[96,97] value=4 raw="4"
            right: Literal[102,103] value=0 raw="0"
        alternate: Literal[107,108] value=0 raw="0"
  body[4]: VariableDeclaration[110,149] kind="var"
    declarations: VariableDeclarator[114,148]
      id: Identifier[114,115] name="b"
      init: ConditionalExpression[118,148]
        test: CallExpression[118,122]
          callee: Identifier[118,119] name="f"
          arguments: Literal[120,121] value=0 raw="0"
        consequent: Literal[125,126] value=0 raw="0"
        alternate: LogicalExpression[129,148] operator="&&"
          left: Literal[129,130] value=1 raw="1"
          right: LogicalExpression[135,147] operator="||"
            left: SequenceExpression[136,141]
              expressions[0]: Literal[136,137] value=0 raw="0"
              expressions[1]: UnaryExpression[139,141] prefix operator="-"
                argument: Literal[140,141] value=5 raw="5"
            right: Literal[146,147] value=0 raw="0"
  body[5]: VariableDeclaration[150,195] kind="var"
    declarations: VariableDeclarator[154,194]
      id: Identifier[154,155] name="d"
      init: ConditionalExpression[158,194]
        test: CallExpression[158,162]
          callee: Identifier[158,159] name="f"
          arguments: Literal[160,161] value=1 raw="1"
        consequent: LogicalExpression[165,190] operator="&&"
          left: Literal[165,166] value=1 raw="1"
          right: LogicalExpression[171,189] operator="||"
            left: SequenceExpression[172,183]
              expressions[0]: AssignmentExpression[173,178] operator="="
                left: Identifier[173,174] name="c"
                right: Literal[177,178] value=1 raw="1"
              expressions[1]: UnaryExpression[181,183] prefix operator="-"
                argument: Literal[182,183] value=6 raw="6"
            right: Literal[188,189] value=0 raw="0"
        alternate: Literal[193,194] value=0 raw="0"
  body[6]: ExpressionStatement[196,226]
    expression: CallExpression[196,225]
      callee: MemberExpression[196,207]
        object: Identifier[196,203] name="console"
        property: Identifier[204,207] name="log"
      arguments[0]: Identifier[208,209] name="a"
      arguments[1]: Identifier[211,212] name="b"
      arguments[2]: Identifier[214,215] name="d"
      arguments[3]: Identifier[217,218] name="c"
      arguments[4]: Identifier[220,224] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
var c = 0;
function f(v) {
  seen.push(v);
  return v;
}
var a = f(1) ? 1 && ((0, -4) || 0) : 0;
var b = f(0) ? 0 : 1 && ((0, -5) || 0);
var d = f(1) ? 1 && ((c = 1, -6) || 0) : 0;
console.log(a, b, d, c, seen);
```

## prints {"mode":"minify"}: code

```
var seen=[];var c=0;function f(v){seen.push(v);return v}var a=f(1)?1&&((0,-4)||0):0;var b=f(0)?0:1&&((0,-5)||0);var d=f(1)?1&&((c=1,-6)||0):0;console.log(a,b,d,c,seen);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[],c=0;function f(v){return seen.push(v),v}var a=f(1)?(0,-4):0,b=f(0)?0:(0,-5),d=f(1)?(c=1,-6):0;console.log(a,b,d,c,seen);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var seen=[],c=0;function f(e){return seen.push(e),e}var a=f(1)?(0,-4):0,b=f(0)?0:(0,-5),d=f(1)?(c=1,-6):0;console.log(a,b,d,c,seen);
```

## prints {"mode":"copy"}: code

```
var seen = [];
var c = 0;
function f(v) {
	seen.push(v);
	return v;
}
var a = f(1) ? 1 && ((0, -4) || 0) : 0;
var b = f(0) ? 0 : 1 && ((0, -5) || 0);
var d = f(1) ? 1 && (((c = 1), -6) || 0) : 0;
console.log(a, b, d, c, seen);

```
