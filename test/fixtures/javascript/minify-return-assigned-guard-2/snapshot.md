## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] =[18,19] [[20,21] ][21,22] )[22,23] {[24,25] var[38,41] name[42,43] ,[43,44] name[45,46] =[47,48] string[49,57|50,56]="unused" ;[57,58] if[71,73] ([74,75] name[75,84] .[84,85] name[85,91] ==/!=/===/!==[92,94] num[95,96] )[96,97] {[98,99] name[116,120] =[121,122] [[123,124] name[124,128] ][128,129] ;[129,130] }[143,144] return[157,163] name[164,168] ;[168,169] }[178,179] name[188,195] .[195,196] name[196,199] ([199,200] name[200,204] .[204,205] name[205,214] ([214,215] [[215,216] name[216,219] ([219,220] )[220,221] ,[221,222] name[223,226] ([226,227] null[227,231] )[231,232] ,[232,233] name[234,237] ([237,238] num[238,239] ,[239,240] num[241,242] )[242,243] ][243,244] )[244,245] )[245,246] ;[246,247] end=248
```

## parses: tree

```
Program[0,248] sourceType="module"
  body[0]: FunctionDeclaration[0,179]
    id: Identifier[9,12] name="foo"
    params: AssignmentPattern[13,22]
      left: Identifier[13,17] name="data"
      right: ArrayExpression[20,22]
    body: BlockStatement[24,179]
      body[0]: VariableDeclaration[38,58] kind="var"
        declarations[0]: VariableDeclarator[42,43]
          id: Identifier[42,43] name="u"
        declarations[1]: VariableDeclarator[45,57]
          id: Identifier[45,46] name="v"
          init: Literal[49,57] value="unused" raw="\"unused\""
      body[1]: IfStatement[71,144]
        test: BinaryExpression[75,96] operator="=="
          left: MemberExpression[75,91]
            object: Identifier[75,84] name="arguments"
            property: Identifier[85,91] name="length"
          right: Literal[95,96] value=1 raw="1"
        consequent: BlockStatement[98,144]
          body: ExpressionStatement[116,130]
            expression: AssignmentExpression[116,129] operator="="
              left: Identifier[116,120] name="data"
              right: ArrayExpression[123,129]
                elements: Identifier[124,128] name="data"
      body[2]: ReturnStatement[157,169]
        argument: Identifier[164,168] name="data"
  body[1]: ExpressionStatement[188,247]
    expression: CallExpression[188,246]
      callee: MemberExpression[188,199]
        object: Identifier[188,195] name="console"
        property: Identifier[196,199] name="log"
      arguments: CallExpression[200,245]
        callee: MemberExpression[200,214]
          object: Identifier[200,204] name="JSON"
          property: Identifier[205,214] name="stringify"
        arguments: ArrayExpression[215,244]
          elements[0]: CallExpression[216,221]
            callee: Identifier[216,219] name="foo"
          elements[1]: CallExpression[223,232]
            callee: Identifier[223,226] name="foo"
            arguments: Literal[227,231] raw="null"
          elements[2]: CallExpression[234,243]
            callee: Identifier[234,237] name="foo"
            arguments[0]: Literal[238,239] value=5 raw="5"
            arguments[1]: Literal[241,242] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
function foo(data = []) {
  var u, v = "unused";
  if (arguments.length == 1) {
    data = [data];
  }
  return data;
}
console.log(JSON.stringify([foo(), foo(null), foo(5, 6)]));
```

## prints {"mode":"minify"}: code

```
function foo(data=[]){var u,v="unused";if(arguments.length==1){data=[data]}return data}console.log(JSON.stringify([foo(),foo(null),foo(5,6)]));
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify"}: code

```
function foo(o=[]){return arguments.length==1&&(o=[o]),o}console.log(JSON.stringify([foo(),foo(null),foo(5,6)]));
```

## prints {"mode":"copy"}: code

```
function foo(data = []) {
            var u, v = "unused";
            if (arguments.length == 1) {
                data = [data];
            }
            return data;
        }
        console.log(JSON.stringify([foo(), foo(null), foo(5, 6)]));

```
