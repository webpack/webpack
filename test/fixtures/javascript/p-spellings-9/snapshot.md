## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] ,[15,16] name[17,18] ,[18,19] name[20,21] )[21,22] {[23,24] ([26,27] !/~[27,28] name[28,29] ||[30,32] !/~[33,34] name[34,35] )[35,36] &&[37,39] ([40,41] name[41,42] ([42,43] )[43,44] ||[45,47] name[48,49] ([49,50] )[50,51] )[51,52] ;[52,53] if[55,57] ([58,59] ([59,60] name[60,61] ([61,62] )[62,63] ,[63,64] !/~[65,66] !/~[66,67] name[67,68] )[68,69] )[69,70] name[71,78] .[78,79] name[79,82] ([82,83] string[83,86|84,85]="b" )[86,87] ;[87,88] }[89,90] name[91,92] ([92,93] num[93,94] ,[94,95] num[96,97] ,[97,98] ([99,100] )[100,101] =>[102,104] num[105,106] ,[106,107] ([108,109] )[109,110] =>[111,113] name[114,121] .[121,122] name[122,125] ([125,126] string[126,129|127,128]="d" )[129,130] )[130,131] ;[131,132] name[133,134] ([134,135] num[135,136] ,[136,137] num[138,139] ,[139,140] ([141,142] )[142,143] =>[144,146] num[147,148] ,[148,149] ([150,151] )[151,152] =>[153,155] name[156,163] .[163,164] name[164,167] ([167,168] string[168,171|169,170]="e" )[171,172] )[172,173] ;[173,174] end=175
```

## parses: tree

```
Program[0,175] sourceType="module"
  body[0]: FunctionDeclaration[0,90]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    params[2]: Identifier[17,18] name="c"
    params[3]: Identifier[20,21] name="d"
    body: BlockStatement[23,90]
      body[0]: ExpressionStatement[26,53]
        expression: LogicalExpression[26,52] operator="&&"
          left: LogicalExpression[27,35] operator="||"
            left: UnaryExpression[27,29] prefix operator="!"
              argument: Identifier[28,29] name="a"
            right: UnaryExpression[33,35] prefix operator="!"
              argument: Identifier[34,35] name="b"
          right: LogicalExpression[41,51] operator="||"
            left: CallExpression[41,44]
              callee: Identifier[41,42] name="c"
            right: CallExpression[48,51]
              callee: Identifier[48,49] name="d"
      body[1]: IfStatement[55,88]
        test: SequenceExpression[60,68]
          expressions[0]: CallExpression[60,63]
            callee: Identifier[60,61] name="c"
          expressions[1]: UnaryExpression[65,68] prefix operator="!"
            argument: UnaryExpression[66,68] prefix operator="!"
              argument: Identifier[67,68] name="b"
        consequent: ExpressionStatement[71,88]
          expression: CallExpression[71,87]
            callee: MemberExpression[71,82]
              object: Identifier[71,78] name="console"
              property: Identifier[79,82] name="log"
            arguments: Literal[83,86] value="b" raw="\"b\""
  body[1]: ExpressionStatement[91,132]
    expression: CallExpression[91,131]
      callee: Identifier[91,92] name="f"
      arguments[0]: Literal[93,94] value=1 raw="1"
      arguments[1]: Literal[96,97] value=1 raw="1"
      arguments[2]: ArrowFunctionExpression[99,106] expression
        body: Literal[105,106] value=0 raw="0"
      arguments[3]: ArrowFunctionExpression[108,130] expression
        body: CallExpression[114,130]
          callee: MemberExpression[114,125]
            object: Identifier[114,121] name="console"
            property: Identifier[122,125] name="log"
          arguments: Literal[126,129] value="d" raw="\"d\""
  body[2]: ExpressionStatement[133,174]
    expression: CallExpression[133,173]
      callee: Identifier[133,134] name="f"
      arguments[0]: Literal[135,136] value=0 raw="0"
      arguments[1]: Literal[138,139] value=0 raw="0"
      arguments[2]: ArrowFunctionExpression[141,148] expression
        body: Literal[147,148] value=1 raw="1"
      arguments[3]: ArrowFunctionExpression[150,172] expression
        body: CallExpression[156,172]
          callee: MemberExpression[156,167]
            object: Identifier[156,163] name="console"
            property: Identifier[164,167] name="log"
          arguments: Literal[168,171] value="e" raw="\"e\""
```

## prints {"mode":"beautify"}: code

```
function f(a, b, c, d) {
  (!a || !b) && (c() || d());
  if (c(), !!b) console.log("b");
}
f(1, 1, () => 0, () => console.log("d"));
f(0, 0, () => 1, () => console.log("e"));
```

## prints {"mode":"minify"}: code

```
function f(a,b,c,d){(!a||!b)&&(c()||d());if(c(),!!b)console.log("b")}f(1,1,()=>0,()=>console.log("d"));f(0,0,()=>1,()=>console.log("e"));
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
function f(a,b,c,d){a&&b||c()||d(),c(),b&&console.log(`b`)}f(1,1,()=>0,()=>console.log(`d`)),f(0,0,()=>1,()=>console.log(`e`));
```

## prints {"mode":"copy"}: code

```
function f(a, b, c, d) {
	(!a || !b) && (c() || d());
	if ((c(), !!b)) console.log("b");
}
f(1, 1, () => 0, () => console.log("d"));
f(0, 0, () => 1, () => console.log("e"));

```
