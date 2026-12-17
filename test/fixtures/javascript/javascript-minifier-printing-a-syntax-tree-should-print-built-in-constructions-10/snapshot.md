## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] new[3,6] name[7,13] ,[13,14] name[14,20] ([20,21] )[21,22] ,[22,23] new[23,26] name[27,33] ([33,34] )[34,35] ][35,36] ;[36,37] name[37,43] ([43,44] )[44,45] .[45,46] name[46,47] =[47,48] num[48,49] ;[49,50] new[50,53] name[54,60] ([60,61] )[61,62] .[62,63] name[63,64] =[64,65] num[65,66] ;[66,67] name[67,68] =[68,69] ([69,70] )[70,71] =>[71,73] name[73,79] ([79,80] )[80,81] ;[81,82] name[82,83] =[83,84] ([84,85] )[85,86] =>[86,88] new[88,91] name[92,98] ([98,99] )[99,100] .[100,101] name[101,102] ;[102,103] name[103,104] =[104,105] name[105,106] ?[106,107] name[107,113] ([113,114] )[114,115] :[115,116] [[116,117] ][117,118] end=118
```

## parses: tree

```
Program[0,118] sourceType="module"
  body[0]: ExpressionStatement[0,37]
    expression: AssignmentExpression[0,36] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,36]
        elements[0]: NewExpression[3,13]
          callee: Identifier[7,13] name="Object"
        elements[1]: CallExpression[14,22]
          callee: Identifier[14,20] name="Object"
        elements[2]: NewExpression[23,35]
          callee: Identifier[27,33] name="Object"
  body[1]: ExpressionStatement[37,50]
    expression: AssignmentExpression[37,49] operator="="
      left: MemberExpression[37,47]
        object: CallExpression[37,45]
          callee: Identifier[37,43] name="Object"
        property: Identifier[46,47] name="a"
      right: Literal[48,49] value=1 raw="1"
  body[2]: ExpressionStatement[50,67]
    expression: AssignmentExpression[50,66] operator="="
      left: MemberExpression[50,64]
        object: NewExpression[50,62]
          callee: Identifier[54,60] name="Object"
        property: Identifier[63,64] name="b"
      right: Literal[65,66] value=1 raw="1"
  body[3]: ExpressionStatement[67,82]
    expression: AssignmentExpression[67,81] operator="="
      left: Identifier[67,68] name="f"
      right: ArrowFunctionExpression[69,81] expression
        body: CallExpression[73,81]
          callee: Identifier[73,79] name="Object"
  body[4]: ExpressionStatement[82,103]
    expression: AssignmentExpression[82,102] operator="="
      left: Identifier[82,83] name="g"
      right: ArrowFunctionExpression[84,102] expression
        body: MemberExpression[88,102]
          object: NewExpression[88,100]
            callee: Identifier[92,98] name="Object"
          property: Identifier[101,102] name="c"
  body[5]: ExpressionStatement[103,118]
    expression: AssignmentExpression[103,118] operator="="
      left: Identifier[103,104] name="h"
      right: ConditionalExpression[105,118]
        test: Identifier[105,106] name="a"
        consequent: CallExpression[107,115]
          callee: Identifier[107,113] name="Object"
        alternate: ArrayExpression[116,118]
```

## prints {"mode":"beautify"}: code

```
x = [new Object(), Object(), new Object()];
Object().a = 1;
(new Object()).b = 1;
f = () => Object();
g = () => (new Object()).c;
h = a ? Object() : [];
```

## prints {"mode":"minify"}: code

```
x=[new Object,Object(),new Object];Object().a=1;(new Object).b=1;f=()=>Object();g=()=>(new Object).c;h=a?Object():[];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[{},{},{}];({}).a=1;({}).b=1;f=()=>({}),g=()=>({}.c),h=a?{}:[];
```

## prints {"mode":"copy"}: code

```
x=[new Object,Object(),new Object()];Object().a=1;new Object().b=1;f=()=>Object();g=()=>new Object().c;h=a?Object():[]
```
