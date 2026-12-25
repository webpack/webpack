## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] !/~[19,20] ([20,21] name[21,22] ||[22,24] name[24,25] )[25,26] )[26,27] return[27,33] this[34,38] ;[38,39] name[39,46] .[46,47] name[47,50] ([50,51] string[51,56|52,55]="one" )[56,57] ;[57,58] name[58,65] .[65,66] name[66,69] ([69,70] string[70,75|71,74]="two" )[75,76] ;[76,77] return[77,83] this[84,88] }[88,89] name[89,96] .[96,97] name[97,101] =[101,102] name[102,103] ;[103,104] name[104,105] ([105,106] false[106,111] ,[111,112] true[112,116] )[116,117] ;[117,118] name[118,119] ([119,120] false[120,125] ,[125,126] false[126,131] )[131,132] end=133
```

## parses: tree

```
Program[0,133] sourceType="module"
  body[0]: FunctionDeclaration[0,89]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,89]
      body[0]: IfStatement[16,39]
        test: UnaryExpression[19,26] prefix operator="!"
          argument: LogicalExpression[21,25] operator="||"
            left: Identifier[21,22] name="a"
            right: Identifier[24,25] name="b"
        consequent: ReturnStatement[27,39]
          argument: ThisExpression[34,38]
      body[1]: ExpressionStatement[39,58]
        expression: CallExpression[39,57]
          callee: MemberExpression[39,50]
            object: Identifier[39,46] name="console"
            property: Identifier[47,50] name="log"
          arguments: Literal[51,56] value="one" raw="'one'"
      body[2]: ExpressionStatement[58,77]
        expression: CallExpression[58,76]
          callee: MemberExpression[58,69]
            object: Identifier[58,65] name="console"
            property: Identifier[66,69] name="log"
          arguments: Literal[70,75] value="two" raw="'two'"
      body[3]: ReturnStatement[77,88]
        argument: ThisExpression[84,88]
  body[1]: ExpressionStatement[89,104]
    expression: AssignmentExpression[89,103] operator="="
      left: MemberExpression[89,101]
        object: Identifier[89,96] name="console"
        property: Identifier[97,101] name="keep"
      right: Identifier[102,103] name="f"
  body[2]: ExpressionStatement[104,118]
    expression: CallExpression[104,117]
      callee: Identifier[104,105] name="f"
      arguments[0]: Literal[106,111] value=false raw="false"
      arguments[1]: Literal[112,116] value=true raw="true"
  body[3]: ExpressionStatement[118,132]
    expression: CallExpression[118,132]
      callee: Identifier[118,119] name="f"
      arguments[0]: Literal[120,125] value=false raw="false"
      arguments[1]: Literal[126,131] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (!(a || b)) return this;
  console.log("one");
  console.log("two");
  return this;
}
console.keep = f;
f(false, true);
f(false, false);
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(!(a||b))return this;console.log("one");console.log("two");return this}console.keep=f;f(false,true);f(false,false);
```

## prints {"compress":true,"mangle":false,"ecma":2020,"mode":"minify"}: code

```
function f(a,b){return!a&&!b||(console.log(`one`),console.log(`two`)),this}console.keep=f,f(!1,!0),f(!1,!1);
```

## prints {"mode":"copy"}: code

```
function f(a,b){if(!(a||b))return this;console.log('one');console.log('two');return this}console.keep=f;f(false,true);f(false,false)

```
