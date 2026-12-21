## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] =[18,19] [[20,21] ][21,22] )[22,23] {[24,25] var[30,33] name[34,35] ,[35,36] name[45,46] =[47,48] string[49,57|50,56]="unused" ;[57,58] if[63,65] ([66,67] name[67,76] .[76,77] name[77,83] ==/!=/===/!==[84,86] num[87,88] )[88,89] {[90,91] name[100,104] =[105,106] [[107,108] name[108,112] ][112,113] ;[113,114] }[119,120] return[125,131] name[132,136] ;[136,137] }[138,139] name[140,147] .[147,148] name[148,151] ([151,152] name[152,156] .[156,157] name[157,166] ([166,167] [[167,168] name[168,171] ([171,172] )[172,173] ,[173,174] name[175,178] ([178,179] null[179,183] )[183,184] ,[184,185] name[186,189] ([189,190] num[190,191] ,[191,192] num[193,194] )[194,195] ][195,196] )[196,197] )[197,198] ;[198,199] end=200
```

## parses: tree

```
Program[0,200] sourceType="module"
  body[0]: FunctionDeclaration[0,139]
    id: Identifier[9,12] name="foo"
    params: AssignmentPattern[13,22]
      left: Identifier[13,17] name="data"
      right: ArrayExpression[20,22]
    body: BlockStatement[24,139]
      body[0]: VariableDeclaration[30,58] kind="var"
        declarations[0]: VariableDeclarator[34,35]
          id: Identifier[34,35] name="u"
        declarations[1]: VariableDeclarator[45,57]
          id: Identifier[45,46] name="v"
          init: Literal[49,57] value="unused" raw="\"unused\""
      body[1]: IfStatement[63,120]
        test: BinaryExpression[67,88] operator="=="
          left: MemberExpression[67,83]
            object: Identifier[67,76] name="arguments"
            property: Identifier[77,83] name="length"
          right: Literal[87,88] value=1 raw="1"
        consequent: BlockStatement[90,120]
          body: ExpressionStatement[100,114]
            expression: AssignmentExpression[100,113] operator="="
              left: Identifier[100,104] name="data"
              right: ArrayExpression[107,113]
                elements: Identifier[108,112] name="data"
      body[2]: ReturnStatement[125,137]
        argument: Identifier[132,136] name="data"
  body[1]: ExpressionStatement[140,199]
    expression: CallExpression[140,198]
      callee: MemberExpression[140,151]
        object: Identifier[140,147] name="console"
        property: Identifier[148,151] name="log"
      arguments: CallExpression[152,197]
        callee: MemberExpression[152,166]
          object: Identifier[152,156] name="JSON"
          property: Identifier[157,166] name="stringify"
        arguments: ArrayExpression[167,196]
          elements[0]: CallExpression[168,173]
            callee: Identifier[168,171] name="foo"
          elements[1]: CallExpression[175,184]
            callee: Identifier[175,178] name="foo"
            arguments: Literal[179,183] raw="null"
          elements[2]: CallExpression[186,195]
            callee: Identifier[186,189] name="foo"
            arguments[0]: Literal[190,191] value=5 raw="5"
            arguments[1]: Literal[193,194] value=6 raw="6"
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

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
function foo(o=[]){return arguments.length==1&&(o=[o]),o}console.log(JSON.stringify([foo(),foo(null),foo(5,6)]));
```

## prints {"mode":"copy"}: code

```
function foo(data = []) {
    var u,
        v = "unused";
    if (arguments.length == 1) {
        data = [data];
    }
    return data;
}
console.log(JSON.stringify([foo(), foo(null), foo(5, 6)]));

```
