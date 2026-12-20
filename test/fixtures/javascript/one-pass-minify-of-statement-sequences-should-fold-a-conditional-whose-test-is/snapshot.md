## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,20] .[20,21] name[21,24] ([24,25] string[25,28|26,27]="x" )[28,29] ;[29,30] return[30,36] num[37,38] }[38,39] name[39,46] .[46,47] name[47,50] ([50,51] {[51,52] }[52,53] ?[53,54] num[54,55] :[55,56] num[56,57] ,[57,58] [[58,59] ][59,60] ?[60,61] num[61,62] :[62,63] name[63,64] ([64,65] )[65,66] ,[66,67] function[67,75] ([75,76] )[76,77] {[77,78] }[78,79] ?[79,80] num[80,81] :[81,82] num[82,83] ,[83,84] ([84,85] ([85,86] )[86,87] =>[87,89] num[89,90] )[90,91] ?[91,92] name[92,93] ([93,94] )[94,95] :[95,96] num[96,97] ,[97,98] [[98,99] name[99,100] ([100,101] )[101,102] ][102,103] ?[103,104] num[104,105] :[105,106] num[106,107] ,[107,108] regexp[108,111|109,110]=/a/ ?[111,112] num[112,113] :[113,114] name[114,115] ([115,116] )[116,117] )[117,118] end=118
```

## parses: tree

```
Program[0,118] sourceType="module"
  body[0]: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="x"
    body: BlockStatement[12,39]
      body[0]: ExpressionStatement[13,30]
        expression: CallExpression[13,29]
          callee: MemberExpression[13,24]
            object: Identifier[13,20] name="console"
            property: Identifier[21,24] name="log"
          arguments: Literal[25,28] value="x" raw="\"x\""
      body[1]: ReturnStatement[30,38]
        argument: Literal[37,38] value=7 raw="7"
  body[1]: ExpressionStatement[39,118]
    expression: CallExpression[39,118]
      callee: MemberExpression[39,50]
        object: Identifier[39,46] name="console"
        property: Identifier[47,50] name="log"
      arguments[0]: ConditionalExpression[51,57]
        test: ObjectExpression[51,53]
        consequent: Literal[54,55] value=1 raw="1"
        alternate: Literal[56,57] value=2 raw="2"
      arguments[1]: ConditionalExpression[58,66]
        test: ArrayExpression[58,60]
        consequent: Literal[61,62] value=3 raw="3"
        alternate: CallExpression[63,66]
          callee: Identifier[63,64] name="x"
      arguments[2]: ConditionalExpression[67,83]
        test: FunctionExpression[67,79]
          body: BlockStatement[77,79]
        consequent: Literal[80,81] value=4 raw="4"
        alternate: Literal[82,83] value=5 raw="5"
      arguments[3]: ConditionalExpression[84,97]
        test: ArrowFunctionExpression[85,90] expression
          body: Literal[89,90] value=1 raw="1"
        consequent: CallExpression[92,95]
          callee: Identifier[92,93] name="x"
        alternate: Literal[96,97] value=6 raw="6"
      arguments[4]: ConditionalExpression[98,107]
        test: ArrayExpression[98,103]
          elements: CallExpression[99,102]
            callee: Identifier[99,100] name="x"
        consequent: Literal[104,105] value=7 raw="7"
        alternate: Literal[106,107] value=8 raw="8"
      arguments[5]: ConditionalExpression[108,117]
        test: Literal[108,111] raw="/a/"
        consequent: Literal[112,113] value=9 raw="9"
        alternate: CallExpression[114,117]
          callee: Identifier[114,115] name="x"
```

## prints {"mode":"beautify"}: code

```
function x() {
  console.log("x");
  return 7;
}
console.log(
  {} ? 1 : 2,
  [] ? 3 : x(),
  function () {} ? 4 : 5,
  (() => 1) ? x() : 6,
  [x()] ? 7 : 8,
  /a/ ? 9 : x()
);
```

## prints {"mode":"minify"}: code

```
function x(){console.log("x");return 7}console.log({}?1:2,[]?3:x(),function(){}?4:5,(()=>1)?x():6,[x()]?7:8,/a/?9:x());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function x(){return console.log("x"),7}console.log(1,3,4,x(),(x(),7),9);
```

## prints {"mode":"copy"}: code

```
function x(){console.log("x");return 7}console.log({}?1:2,[]?3:x(),function(){}?4:5,(()=>1)?x():6,[x()]?7:8,/a/?9:x())
```
