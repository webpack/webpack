## tokenizes: tokens

```
name[0,4] .[4,5] name[5,8] =[8,9] name[9,10] ;[10,11] name[11,15] .[15,16] name[16,19] ([19,20] num[20,21] )[21,22] ;[22,23] function[23,31] name[32,33] ([33,34] name[34,38] )[38,39] {[39,40] name[40,44] ([44,45] )[45,46] }[46,47] name[47,52] .[52,53] name[53,60] =[60,61] name[61,62] ;[62,63] name[63,68] .[68,69] name[69,76] ([76,77] num[77,78] )[78,79] ;[79,80] name[80,85] =[85,86] name[86,87] ;[87,88] new[88,91] name[92,97] ([97,98] num[98,99] )[99,100] ;[100,101] name[101,102] =[102,103] num[103,104] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: MemberExpression[0,8]
        object: Identifier[0,4] name="Math"
        property: Identifier[5,8] name="abs"
      right: Identifier[9,10] name="f"
  body[1]: ExpressionStatement[11,23]
    expression: CallExpression[11,22]
      callee: MemberExpression[11,19]
        object: Identifier[11,15] name="Math"
        property: Identifier[16,19] name="abs"
      arguments: Literal[20,21] value=1 raw="1"
  body[2]: FunctionDeclaration[23,47]
    id: Identifier[32,33] name="g"
    params: Identifier[34,38] name="Date"
    body: BlockStatement[39,47]
      body: ExpressionStatement[40,46]
        expression: CallExpression[40,46]
          callee: Identifier[40,44] name="Date"
  body[3]: ExpressionStatement[47,63]
    expression: AssignmentExpression[47,62] operator="="
      left: MemberExpression[47,60]
        object: Identifier[47,52] name="Array"
        property: Identifier[53,60] name="isArray"
      right: Identifier[61,62] name="h"
  body[4]: ExpressionStatement[63,80]
    expression: CallExpression[63,79]
      callee: MemberExpression[63,76]
        object: Identifier[63,68] name="Array"
        property: Identifier[69,76] name="isArray"
      arguments: Literal[77,78] value=1 raw="1"
  body[5]: ExpressionStatement[80,88]
    expression: AssignmentExpression[80,87] operator="="
      left: Identifier[80,85] name="Array"
      right: Identifier[86,87] name="k"
  body[6]: ExpressionStatement[88,101]
    expression: NewExpression[88,100]
      callee: Identifier[92,97] name="Array"
      arguments: Literal[98,99] value=1 raw="1"
  body[7]: ExpressionStatement[101,104]
    expression: AssignmentExpression[101,104] operator="="
      left: Identifier[101,102] name="x"
      right: Literal[103,104] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Math.abs = f;
Math.abs(1);
function g(Date) {
  Date();
}
Array.isArray = h;
Array.isArray(1);
Array = k;
new Array(1);
x = 1;
```

## prints {"mode":"minify"}: code

```
Math.abs=f;Math.abs(1);function g(Date){Date()}Array.isArray=h;Array.isArray(1);Array=k;new Array(1);x=1;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function g(a){a()}Math.abs=f,Math.abs(1),Array.isArray=h,Array.isArray(1),Array=k,new Array(1),x=1;
```

## prints {"mode":"copy"}: code

```
Math.abs=f;Math.abs(1);function g(Date){Date()}Array.isArray=h;Array.isArray(1);Array=k;new Array(1);x=1
```
