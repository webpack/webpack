## tokenizes: tokens

```
comment[0,10|2,8|0,2]/* var[11,14] name[15,16] =[17,18] string[19,35|20,34]="[object Array]" ;[35,36] comment[37,47|39,45|37,39]/* var[48,51] name[52,53] =[54,55] num[56,59] ,[59,60] name[61,62] =[63,64] num[65,66] ,[66,67] name[68,69] =[70,71] string[72,75|73,74]="d" ;[75,76] function[77,85] name[86,87] ([87,88] name[88,89] )[89,90] {[90,91] var[92,95] name[96,97] =[98,99] num[100,101] ;[101,102] function[103,111] name[112,113] ([113,114] )[114,115] {[115,116] return[117,123] name[124,125] }[126,127] var[128,131] name[132,133] =[134,135] name[136,137] ;[137,138] const[139,144] name[145,146] =[147,148] num[149,150] ;[150,151] if[152,154] ([155,156] name[156,157] )[157,158] {[159,160] var[161,164] name[165,166] =[167,168] num[169,170] ;[170,171] name[172,173] ([173,174] name[174,175] ,[175,176] name[177,178] )[178,179] }[180,181] return[182,188] [[189,190] name[190,191] .[191,192] name[192,193] ==/!=/===/!==[194,196] name[197,198] ,[198,199] name[200,201] ,[201,202] name[203,204] ,[204,205] name[206,207] .[207,208] name[208,209] ,[209,210] name[211,212] ,[212,213] {[214,215] name[215,216] }[216,217] ,[217,218] name[219,220] ,[220,221] new[222,225] name[226,231] ([231,232] string[232,235|233,234]="e" )[235,236] ,[236,237] new[238,241] name[242,245] ([245,246] )[246,247] ][247,248] }[249,250] function[251,259] name[260,261] ([261,262] )[262,263] {[263,264] name[265,266] ([266,267] name[267,268] )[268,269] ;[269,270] var[271,274] name[275,276] =[277,278] num[279,280] ;[280,281] }[282,283] name[284,285] ([285,286] name[286,287] )[287,288] end=288
```

## parses: tree

```
Program[0,288] sourceType="module"
  body[0]: VariableDeclaration[11,36] kind="var"
    declarations: VariableDeclarator[15,35]
      id: Identifier[15,16] name="A"
      init: Literal[19,35] value="[object Array]" raw="\"[object Array]\""
  body[1]: VariableDeclaration[48,76] kind="var"
    declarations[0]: VariableDeclarator[52,59]
      id: Identifier[52,53] name="B"
      init: Literal[56,59] value=200 raw="200"
    declarations[1]: VariableDeclarator[61,66]
      id: Identifier[61,62] name="C"
      init: Literal[65,66] value=1 raw="1"
    declarations[2]: VariableDeclarator[68,75]
      id: Identifier[68,69] name="D"
      init: Literal[72,75] value="d" raw="\"d\""
  body[2]: FunctionDeclaration[77,250]
    id: Identifier[86,87] name="f"
    params: Identifier[88,89] name="o"
    body: BlockStatement[90,250]
      body[0]: VariableDeclaration[92,102] kind="var"
        declarations: VariableDeclarator[96,101]
          id: Identifier[96,97] name="a"
          init: Literal[100,101] value=1 raw="1"
      body[1]: FunctionDeclaration[103,127]
        id: Identifier[112,113] name="g"
        body: BlockStatement[115,127]
          body: ReturnStatement[117,125]
            argument: Identifier[124,125] name="a"
      body[2]: VariableDeclaration[128,138] kind="var"
        declarations: VariableDeclarator[132,137]
          id: Identifier[132,133] name="b"
          init: Identifier[136,137] name="g"
      body[3]: VariableDeclaration[139,151] kind="const"
        declarations: VariableDeclarator[145,150]
          id: Identifier[145,146] name="K"
          init: Literal[149,150] value=2 raw="2"
      body[4]: IfStatement[152,181]
        test: Identifier[156,157] name="o"
        consequent: BlockStatement[159,181]
          body[0]: VariableDeclaration[161,171] kind="var"
            declarations: VariableDeclarator[165,170]
              id: Identifier[165,166] name="u"
              init: Literal[169,170] value=1 raw="1"
          body[1]: ExpressionStatement[172,179]
            expression: CallExpression[172,179]
              callee: Identifier[172,173] name="h"
              arguments[0]: Identifier[174,175] name="K"
              arguments[1]: Identifier[177,178] name="K"
      body[5]: ReturnStatement[182,248]
        argument: ArrayExpression[189,248]
          elements[0]: BinaryExpression[190,198] operator="=="
            left: MemberExpression[190,193]
              object: Identifier[190,191] name="o"
              property: Identifier[192,193] name="t"
            right: Identifier[197,198] name="A"
          elements[1]: Identifier[200,201] name="A"
          elements[2]: Identifier[203,204] name="B"
          elements[3]: MemberExpression[206,209]
            object: Identifier[206,207] name="B"
            property: Identifier[208,209] name="x"
          elements[4]: Identifier[211,212] name="C"
          elements[5]: ObjectExpression[214,217]
            properties: Property[215,216] shorthand kind="init"
              key: Identifier[215,216] name="C"
              value: Identifier[215,216] name="C"
          elements[6]: Identifier[219,220] name="D"
          elements[7]: NewExpression[222,236]
            callee: Identifier[226,231] name="Error"
            arguments: Literal[232,235] value="e" raw="\"e\""
          elements[8]: NewExpression[238,247]
            callee: Identifier[242,245] name="Map"
  body[3]: FunctionDeclaration[251,283]
    id: Identifier[260,261] name="k"
    body: BlockStatement[263,283]
      body[0]: ExpressionStatement[265,270]
        expression: CallExpression[265,269]
          callee: Identifier[265,266] name="g"
          arguments: Identifier[267,268] name="V"
      body[1]: VariableDeclaration[271,281] kind="var"
        declarations: VariableDeclarator[275,280]
          id: Identifier[275,276] name="V"
          init: Literal[279,280] value=2 raw="2"
  body[4]: ExpressionStatement[284,288]
    expression: CallExpression[284,288]
      callee: Identifier[284,285] name="f"
      arguments: Identifier[286,287] name="k"
```

## prints {"mode":"beautify"}: code

```
var A = "[object Array]";
var B = 200, C = 1, D = "d";
function f(o) {
  var a = 1;
  function g() {
    return a;
  }
  var b = g;
  const K = 2;
  if (o) {
    var u = 1;
    h(K, K);
  }
  return [o.t == A, A, B, B.x, C, { C: C }, D, new Error("e"), new Map()];
}
function k() {
  g(V);
  var V = 2;
}
f(k);
```

## prints {"mode":"minify"}: code

```
var A="[object Array]";var B=200,C=1,D="d";function f(o){var a=1;function g(){return a}var b=g;const K=2;if(o){var u=1;h(K,K)}return[o.t==A,A,B,B.x,C,{C:C},D,new Error("e"),new Map]}function k(){g(V);var V=2}f(k);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":false}}: code

```
var A="[object Array]";!function(r){r&&h(2,2),[r.t==A,A,200,200..x,1,{C:1},"d",Error("e"),new Map]}(function(){g(r);var r=2});
```

## prints {"mode":"copy"}: code

```
/** doc */ var A = "[object Array]"; /** doc */ var B = 200, C = 1, D = "d"; function f(o){ var a = 1; function g(){ return a } var b = g; const K = 2; if (o) { var u = 1; h(K, K) } return [o.t == A, A, B, B.x, C, {C}, D, new Error("e"), new Map()] } function k(){ g(V); var V = 2; } f(k)
```
