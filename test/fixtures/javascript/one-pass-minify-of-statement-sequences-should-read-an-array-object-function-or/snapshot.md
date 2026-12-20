## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,20] .[20,21] name[21,24] ([24,25] string[25,28|26,27]="x" )[28,29] ;[29,30] return[30,36] num[37,38] }[38,39] name[39,46] .[46,47] name[47,50] ([50,51] [[51,52] num[52,53] ][53,54] &&[54,56] num[56,57] ,[57,58] [[58,59] ][59,60] &&[60,62] name[62,63] ([63,64] )[64,65] ,[65,66] regexp[66,69|67,68]=/a/ ||[69,71] name[71,72] ([72,73] )[73,74] ,[74,75] [[75,76] name[76,77] ([77,78] )[78,79] ][79,80] &&[80,82] num[82,83] ,[83,84] ([84,85] ([85,86] )[86,87] =>[87,89] num[89,90] )[90,91] &&[91,93] num[93,94] ,[94,95] [[95,96] ][96,97] ||[97,99] name[99,100] ([100,101] )[101,102] ,[102,103] {[103,104] }[104,105] &&[105,107] num[107,108] )[108,109] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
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
  body[1]: ExpressionStatement[39,109]
    expression: CallExpression[39,109]
      callee: MemberExpression[39,50]
        object: Identifier[39,46] name="console"
        property: Identifier[47,50] name="log"
      arguments[0]: LogicalExpression[51,57] operator="&&"
        left: ArrayExpression[51,54]
          elements: Literal[52,53] value=1 raw="1"
        right: Literal[56,57] value=2 raw="2"
      arguments[1]: LogicalExpression[58,65] operator="&&"
        left: ArrayExpression[58,60]
        right: CallExpression[62,65]
          callee: Identifier[62,63] name="x"
      arguments[2]: LogicalExpression[66,74] operator="||"
        left: Literal[66,69] raw="/a/"
        right: CallExpression[71,74]
          callee: Identifier[71,72] name="x"
      arguments[3]: LogicalExpression[75,83] operator="&&"
        left: ArrayExpression[75,80]
          elements: CallExpression[76,79]
            callee: Identifier[76,77] name="x"
        right: Literal[82,83] value=3 raw="3"
      arguments[4]: LogicalExpression[84,94] operator="&&"
        left: ArrowFunctionExpression[85,90] expression
          body: Literal[89,90] value=1 raw="1"
        right: Literal[93,94] value=4 raw="4"
      arguments[5]: LogicalExpression[95,102] operator="||"
        left: ArrayExpression[95,97]
        right: CallExpression[99,102]
          callee: Identifier[99,100] name="x"
      arguments[6]: LogicalExpression[103,108] operator="&&"
        left: ObjectExpression[103,105]
        right: Literal[107,108] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
function x() {
  console.log("x");
  return 7;
}
console.log(
  [1] && 2,
  [] && x(),
  /a/ || x(),
  [x()] && 3,
  (() => 1) && 4,
  [] || x(),
  {} && 5
);
```

## prints {"mode":"minify"}: code

```
function x(){console.log("x");return 7}console.log([1]&&2,[]&&x(),/a/||x(),[x()]&&3,(()=>1)&&4,[]||x(),{}&&5);
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function x(){return console.log("x"),7}console.log(2,x(),/a/,[x()]&&3,4,[],5);
```

## prints {"mode":"copy"}: code

```
function x(){console.log("x");return 7}console.log([1]&&2,[]&&x(),/a/||x(),[x()]&&3,(()=>1)&&4,[]||x(),{}&&5)
```
