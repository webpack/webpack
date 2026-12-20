## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] function[6,14] name[15,16] ([16,17] )[17,18] {[18,19] }[19,20] name[20,27] .[27,28] name[28,31] ([31,32] !/~[32,33] num[33,34] ,[34,35] !/~[35,36] num[36,37] ,[37,38] !/~[38,39] num[39,40] ,[40,41] !/~[41,42] num[42,43] ,[43,44] !/~[44,45] num[45,46] ,[46,47] !/~[47,48] num[48,49] )[49,50] ,[50,51] name[51,58] .[58,59] name[59,62] ([62,63] !/~[63,64] num[64,65] ,[65,66] string[66,77|67,76]="undefined" ,[77,78] name[78,81] ,[81,82] void[82,86] name[87,88] ([88,89] )[89,90] ==/!=/===/!==[90,93] void[93,97] num[98,99] ,[99,100] name[100,101] ==/!=/===/!==[101,104] void[104,108] num[109,110] )[110,111] ;[111,112] end=112
```

## parses: tree

```
Program[0,112] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="x"
  body[1]: FunctionDeclaration[6,20]
    id: Identifier[15,16] name="f"
    body: BlockStatement[18,20]
  body[2]: ExpressionStatement[20,112]
    expression: SequenceExpression[20,111]
      expressions[0]: CallExpression[20,50]
        callee: MemberExpression[20,31]
          object: Identifier[20,27] name="console"
          property: Identifier[28,31] name="log"
        arguments[0]: UnaryExpression[32,34] prefix operator="!"
          argument: Literal[33,34] value=0 raw="0"
        arguments[1]: UnaryExpression[35,37] prefix operator="!"
          argument: Literal[36,37] value=0 raw="0"
        arguments[2]: UnaryExpression[38,40] prefix operator="!"
          argument: Literal[39,40] value=1 raw="1"
        arguments[3]: UnaryExpression[41,43] prefix operator="!"
          argument: Literal[42,43] value=0 raw="0"
        arguments[4]: UnaryExpression[44,46] prefix operator="!"
          argument: Literal[45,46] value=1 raw="1"
        arguments[5]: UnaryExpression[47,49] prefix operator="!"
          argument: Literal[48,49] value=0 raw="0"
      expressions[1]: CallExpression[51,111]
        callee: MemberExpression[51,62]
          object: Identifier[51,58] name="console"
          property: Identifier[59,62] name="log"
        arguments[0]: UnaryExpression[63,65] prefix operator="!"
          argument: Literal[64,65] value=0 raw="0"
        arguments[1]: Literal[66,77] value="undefined" raw="\"undefined\""
        arguments[2]: Identifier[78,81] name="NaN"
        arguments[3]: BinaryExpression[82,99] operator="==="
          left: UnaryExpression[82,90] prefix operator="void"
            argument: CallExpression[87,90]
              callee: Identifier[87,88] name="f"
          right: UnaryExpression[93,99] prefix operator="void"
            argument: Literal[98,99] value=0 raw="0"
        arguments[4]: BinaryExpression[100,110] operator="==="
          left: Identifier[100,101] name="x"
          right: UnaryExpression[104,110] prefix operator="void"
            argument: Literal[109,110] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var x;
function f() {}
console.log(!0, !0, !1, !0, !1, !0),
console.log(!0, "undefined", NaN, void f() === void 0, x === void 0);
```

## prints {"mode":"minify"}: code

```
var x;function f(){}console.log(!0,!0,!1,!0,!1,!0),console.log(!0,"undefined",NaN,void f()===void 0,x===void 0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x;function f(){}console.log(!0,!0,!1,!0,!1,!0),console.log(!0,"undefined",NaN,void f()===void 0,x===void 0);
```

## prints {"mode":"copy"}: code

```
var x;function f(){}console.log(!0,!0,!1,!0,!1,!0),console.log(!0,"undefined",NaN,void f()===void 0,x===void 0);
```
