## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] )[20,21] {[22,23] var[25,28] name[29,33] ;[33,34] return[36,42] ([43,44] )[44,45] =>[46,48] ([49,50] name[50,54] ?[55,56] name[57,61] ([61,62] name[62,67] )[67,68] :[69,70] name[71,76] )[76,77] ;[77,78] }[79,80] name[81,88] .[88,89] name[89,92] ([92,93] name[93,98] ([98,99] num[99,100] )[100,101] ([101,102] )[102,103] )[103,104] ;[104,105] function[107,115] name[116,119] ([119,120] name[120,125] )[125,126] {[127,128] var[130,133] name[134,138] =[139,140] ([141,142] name[142,148] )[148,149] =>[150,152] name[153,159] +/-[160,161] num[162,163] ;[163,164] return[166,172] ([173,174] )[174,175] =>[176,178] ([179,180] name[180,184] ?[185,186] name[187,191] ([191,192] name[192,197] )[197,198] :[199,200] name[201,206] )[206,207] ;[207,208] }[209,210] name[211,218] .[218,219] name[219,222] ([222,223] name[223,226] ([226,227] num[227,228] )[228,229] ([229,230] )[230,231] )[231,232] ;[232,233] function[235,243] name[244,255] ([255,256] name[256,261] )[261,262] {[263,264] var[266,269] name[270,274] ;[274,275] return[277,283] ([284,285] )[285,286] =>[287,289] ([290,291] ([291,292] name[292,299] .[299,300] name[300,303] ([303,304] string[304,310|305,309]="test" )[310,311] ,[311,312] name[313,317] )[317,318] ?[319,320] name[321,325] ([325,326] name[326,331] )[331,332] :[333,334] name[335,340] )[340,341] ;[341,342] }[343,344] name[345,352] .[352,353] name[353,356] ([356,357] name[357,368] ([368,369] num[369,370] )[370,371] ([371,372] )[372,373] )[373,374] ;[374,375] end=376
```

## parses: tree

```
Program[0,376] sourceType="module"
  body[0]: FunctionDeclaration[0,80]
    id: Identifier[9,14] name="unset"
    params: Identifier[15,20] name="value"
    body: BlockStatement[22,80]
      body[0]: VariableDeclaration[25,34] kind="var"
        declarations: VariableDeclarator[29,33]
          id: Identifier[29,33] name="hook"
      body[1]: ReturnStatement[36,78]
        argument: ArrowFunctionExpression[43,77] expression
          body: ConditionalExpression[50,76]
            test: Identifier[50,54] name="hook"
            consequent: CallExpression[57,68]
              callee: Identifier[57,61] name="hook"
              arguments: Identifier[62,67] name="value"
            alternate: Identifier[71,76] name="value"
  body[1]: ExpressionStatement[81,105]
    expression: CallExpression[81,104]
      callee: MemberExpression[81,92]
        object: Identifier[81,88] name="console"
        property: Identifier[89,92] name="log"
      arguments: CallExpression[93,103]
        callee: CallExpression[93,101]
          callee: Identifier[93,98] name="unset"
          arguments: Literal[99,100] value=3 raw="3"
  body[2]: FunctionDeclaration[107,210]
    id: Identifier[116,119] name="set"
    params: Identifier[120,125] name="value"
    body: BlockStatement[127,210]
      body[0]: VariableDeclaration[130,164] kind="var"
        declarations: VariableDeclarator[134,163]
          id: Identifier[134,138] name="hook"
          init: ArrowFunctionExpression[141,163] expression
            params: Identifier[142,148] name="number"
            body: BinaryExpression[153,163] operator="+"
              left: Identifier[153,159] name="number"
              right: Literal[162,163] value=1 raw="1"
      body[1]: ReturnStatement[166,208]
        argument: ArrowFunctionExpression[173,207] expression
          body: ConditionalExpression[180,206]
            test: Identifier[180,184] name="hook"
            consequent: CallExpression[187,198]
              callee: Identifier[187,191] name="hook"
              arguments: Identifier[192,197] name="value"
            alternate: Identifier[201,206] name="value"
  body[3]: ExpressionStatement[211,233]
    expression: CallExpression[211,232]
      callee: MemberExpression[211,222]
        object: Identifier[211,218] name="console"
        property: Identifier[219,222] name="log"
      arguments: CallExpression[223,231]
        callee: CallExpression[223,229]
          callee: Identifier[223,226] name="set"
          arguments: Literal[227,228] value=4 raw="4"
  body[4]: FunctionDeclaration[235,344]
    id: Identifier[244,255] name="localEffect"
    params: Identifier[256,261] name="value"
    body: BlockStatement[263,344]
      body[0]: VariableDeclaration[266,275] kind="var"
        declarations: VariableDeclarator[270,274]
          id: Identifier[270,274] name="hook"
      body[1]: ReturnStatement[277,342]
        argument: ArrowFunctionExpression[284,341] expression
          body: ConditionalExpression[291,340]
            test: SequenceExpression[292,317]
              expressions[0]: CallExpression[292,311]
                callee: MemberExpression[292,303]
                  object: Identifier[292,299] name="console"
                  property: Identifier[300,303] name="log"
                arguments: Literal[304,310] value="test" raw="\"test\""
              expressions[1]: Identifier[313,317] name="hook"
            consequent: CallExpression[321,332]
              callee: Identifier[321,325] name="hook"
              arguments: Identifier[326,331] name="value"
            alternate: Identifier[335,340] name="value"
  body[5]: ExpressionStatement[345,375]
    expression: CallExpression[345,374]
      callee: MemberExpression[345,356]
        object: Identifier[345,352] name="console"
        property: Identifier[353,356] name="log"
      arguments: CallExpression[357,373]
        callee: CallExpression[357,371]
          callee: Identifier[357,368] name="localEffect"
          arguments: Literal[369,370] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
function unset(value) {
  var hook;
  return () => hook ? hook(value) : value;
}
console.log(unset(3)());

function set(value) {
  var hook = (number) => number + 1;
  return () => hook ? hook(value) : value;
}
console.log(set(4)());

function localEffect(value) {
  var hook;
  return () => (console.log("test"), hook) ? hook(value) : value;
}
console.log(localEffect(5)());
```

## prints {"mode":"minify"}: code

```
function unset(value){var hook;return()=>hook?hook(value):value}console.log(unset(3)());function set(value){var hook=number=>number+1;return()=>hook?hook(value):value}console.log(set(4)());function localEffect(value){var hook;return()=>(console.log("test"),hook)?hook(value):value}console.log(localEffect(5)());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function unset(value){return()=>value}console.log(unset(3)());function set(value){var hook=number=>number+1;return()=>hook?hook(value):value}console.log(set(4)());function localEffect(value){var hook;return()=>(console.log("test"),value)}console.log(localEffect(5)());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function unset(o){return()=>o}console.log(unset(3)());function set(o){var e=o=>o+1;return()=>e?e(o):o}console.log(set(4)());function localEffect(o){var e;return()=>(console.log("test"),o)}console.log(localEffect(5)());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(3),console.log(function(){var hook=number=>number+1;return()=>hook?hook(4):4}()()),console.log(function(){var hook;return()=>(console.log("test"),5)}()());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
console.log(3),console.log(function(){var e=o=>o+1;return()=>e?e(4):4}()()),console.log(function(){var e;return()=>(console.log("test"),5)}()());
```

## prints {"mode":"copy"}: code

```
function unset(value) {
	var hook;
	return () => (hook ? hook(value) : value);
}
console.log(unset(3)());

function set(value) {
	var hook = (number) => number + 1;
	return () => (hook ? hook(value) : value);
}
console.log(set(4)());

function localEffect(value) {
	var hook;
	return () => ((console.log("test"), hook) ? hook(value) : value);
}
console.log(localEffect(5)());

```
