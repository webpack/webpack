## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] !/~[19,20] ([20,21] name[21,22] =[22,23] name[23,24] )[24,25] )[25,26] return[26,32] this[33,37] ;[37,38] name[38,45] .[45,46] name[46,49] ([49,50] string[50,55|51,54]="one" )[55,56] ;[56,57] name[57,64] .[64,65] name[65,68] ([68,69] string[69,74|70,73]="two" )[74,75] ;[75,76] return[76,82] this[83,87] }[87,88] name[88,95] .[95,96] name[96,100] =[100,101] name[101,102] ;[102,103] name[103,104] ([104,105] false[105,110] ,[110,111] true[111,115] )[115,116] ;[116,117] name[117,118] ([118,119] true[119,123] ,[123,124] false[124,129] )[129,130] end=131
```

## parses: tree

```
Program[0,131] sourceType="module"
  body[0]: FunctionDeclaration[0,88]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,88]
      body[0]: IfStatement[16,38]
        test: UnaryExpression[19,25] prefix operator="!"
          argument: AssignmentExpression[21,24] operator="="
            left: Identifier[21,22] name="a"
            right: Identifier[23,24] name="b"
        consequent: ReturnStatement[26,38]
          argument: ThisExpression[33,37]
      body[1]: ExpressionStatement[38,57]
        expression: CallExpression[38,56]
          callee: MemberExpression[38,49]
            object: Identifier[38,45] name="console"
            property: Identifier[46,49] name="log"
          arguments: Literal[50,55] value="one" raw="'one'"
      body[2]: ExpressionStatement[57,76]
        expression: CallExpression[57,75]
          callee: MemberExpression[57,68]
            object: Identifier[57,64] name="console"
            property: Identifier[65,68] name="log"
          arguments: Literal[69,74] value="two" raw="'two'"
      body[3]: ReturnStatement[76,87]
        argument: ThisExpression[83,87]
  body[1]: ExpressionStatement[88,103]
    expression: AssignmentExpression[88,102] operator="="
      left: MemberExpression[88,100]
        object: Identifier[88,95] name="console"
        property: Identifier[96,100] name="keep"
      right: Identifier[101,102] name="f"
  body[2]: ExpressionStatement[103,117]
    expression: CallExpression[103,116]
      callee: Identifier[103,104] name="f"
      arguments[0]: Literal[105,110] value=false raw="false"
      arguments[1]: Literal[111,115] value=true raw="true"
  body[3]: ExpressionStatement[117,130]
    expression: CallExpression[117,130]
      callee: Identifier[117,118] name="f"
      arguments[0]: Literal[119,123] value=true raw="true"
      arguments[1]: Literal[124,129] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (!(a = b)) return this;
  console.log("one");
  console.log("two");
  return this;
}
console.keep = f;
f(false, true);
f(true, false);
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(!(a=b))return this;console.log("one");console.log("two");return this}console.keep=f;f(false,true);f(true,false);
```

## prints {"compress":true,"mangle":false,"ecma":2020,"mode":"minify"}: code

```
function f(a,b){return b&&(console.log(`one`),console.log(`two`)),this}console.keep=f,f(!1,!0),f(!0,!1);
```

## prints {"mode":"copy"}: code

```
function f(a,b){if(!(a=b))return this;console.log('one');console.log('two');return this}console.keep=f;f(false,true);f(true,false)

```
