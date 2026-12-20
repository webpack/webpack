## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,15] )[15,16] {[16,17] if[17,19] ([19,20] !/~[20,21] name[21,25] )[25,26] return[26,32] this[33,37] ;[37,38] name[38,45] .[45,46] name[46,49] ([49,50] string[50,55|51,54]="run" )[55,56] ;[56,57] return[57,63] this[64,68] }[68,69] name[69,76] .[76,77] name[77,81] =[81,82] name[82,83] ;[83,84] name[84,91] .[91,92] name[92,95] ([95,96] name[96,97] .[97,98] name[98,102] ([102,103] {[103,104] }[104,105] ,[105,106] false[106,111] )[111,112] ,[112,113] name[113,114] .[114,115] name[115,119] ([119,120] {[120,121] }[121,122] ,[122,123] true[123,127] )[127,128] )[128,129] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body[0]: FunctionDeclaration[0,69]
    id: Identifier[9,10] name="f"
    params: Identifier[11,15] name="flag"
    body: BlockStatement[16,69]
      body[0]: IfStatement[17,38]
        test: UnaryExpression[20,25] prefix operator="!"
          argument: Identifier[21,25] name="flag"
        consequent: ReturnStatement[26,38]
          argument: ThisExpression[33,37]
      body[1]: ExpressionStatement[38,57]
        expression: CallExpression[38,56]
          callee: MemberExpression[38,49]
            object: Identifier[38,45] name="console"
            property: Identifier[46,49] name="log"
          arguments: Literal[50,55] value="run" raw="'run'"
      body[2]: ReturnStatement[57,68]
        argument: ThisExpression[64,68]
  body[1]: ExpressionStatement[69,84]
    expression: AssignmentExpression[69,83] operator="="
      left: MemberExpression[69,81]
        object: Identifier[69,76] name="console"
        property: Identifier[77,81] name="keep"
      right: Identifier[82,83] name="f"
  body[2]: ExpressionStatement[84,129]
    expression: CallExpression[84,129]
      callee: MemberExpression[84,95]
        object: Identifier[84,91] name="console"
        property: Identifier[92,95] name="log"
      arguments[0]: CallExpression[96,112]
        callee: MemberExpression[96,102]
          object: Identifier[96,97] name="f"
          property: Identifier[98,102] name="call"
        arguments[0]: ObjectExpression[103,105]
        arguments[1]: Literal[106,111] value=false raw="false"
      arguments[1]: CallExpression[113,128]
        callee: MemberExpression[113,119]
          object: Identifier[113,114] name="f"
          property: Identifier[115,119] name="call"
        arguments[0]: ObjectExpression[120,122]
        arguments[1]: Literal[123,127] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
function f(flag) {
  if (!flag) return this;
  console.log("run");
  return this;
}
console.keep = f;
console.log(f.call({}, false), f.call({}, true));
```

## prints {"mode":"minify"}: code

```
function f(flag){if(!flag)return this;console.log("run");return this}console.keep=f;console.log(f.call({},false),f.call({},true));
```

## prints {"compress":true,"mangle":false,"ecma":2020,"mode":"minify"}: code

```
function f(flag){return!flag||console.log(`run`),this}console.keep=f,console.log(f.call({},!1),f.call({},!0));
```

## prints {"mode":"copy"}: code

```
function f(flag){if(!flag)return this;console.log('run');return this}console.keep=f;console.log(f.call({},false),f.call({},true))

```
