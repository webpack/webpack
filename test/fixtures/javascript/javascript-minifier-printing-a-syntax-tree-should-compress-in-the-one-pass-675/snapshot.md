## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,15] )[15,16] {[16,17] name[17,21] .[21,22] name[22,25] =[25,26] name[26,27] ;[27,28] name[28,29] ([29,30] name[30,34] )[34,35] }[35,36] name[36,40] .[40,41] name[41,50] .[50,51] name[51,54] =[54,55] name[55,56] ;[56,57] name[57,58] =[58,59] num[59,60] ;[60,61] name[61,62] =[62,63] name[63,67] .[67,68] name[68,71] ([71,72] +/-[72,73] num[73,74] )[74,75] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body[0]: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="f"
    params: Identifier[11,15] name="Math"
    body: BlockStatement[16,36]
      body[0]: ExpressionStatement[17,28]
        expression: AssignmentExpression[17,27] operator="="
          left: MemberExpression[17,25]
            object: Identifier[17,21] name="Math"
            property: Identifier[22,25] name="abs"
          right: Identifier[26,27] name="g"
      body[1]: ExpressionStatement[28,35]
        expression: CallExpression[28,35]
          callee: Identifier[28,29] name="h"
          arguments: Identifier[30,34] name="Math"
  body[1]: ExpressionStatement[36,57]
    expression: AssignmentExpression[36,56] operator="="
      left: MemberExpression[36,54]
        object: MemberExpression[36,50]
          object: Identifier[36,40] name="Math"
          property: Identifier[41,50] name="prototype"
        property: Identifier[51,54] name="abs"
      right: Identifier[55,56] name="k"
  body[2]: ExpressionStatement[57,61]
    expression: AssignmentExpression[57,60] operator="="
      left: Identifier[57,58] name="y"
      right: Literal[59,60] value=1 raw="1"
  body[3]: ExpressionStatement[61,75]
    expression: AssignmentExpression[61,75] operator="="
      left: Identifier[61,62] name="x"
      right: CallExpression[63,75]
        callee: MemberExpression[63,71]
          object: Identifier[63,67] name="Math"
          property: Identifier[68,71] name="abs"
        arguments: UnaryExpression[72,74] prefix operator="-"
          argument: Literal[73,74] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(Math) {
  Math.abs = g;
  h(Math);
}
Math.prototype.abs = k;
y = 1;
x = Math.abs(-1);
```

## prints {"mode":"minify"}: code

```
function f(Math){Math.abs=g;h(Math)}Math.prototype.abs=k;y=1;x=Math.abs(-1);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){a.abs=g,h(a)}Math.prototype.abs=k,y=1,x=1;
```

## prints {"mode":"copy"}: code

```
function f(Math){Math.abs=g;h(Math)}Math.prototype.abs=k;y=1;x=Math.abs(-1)
```
