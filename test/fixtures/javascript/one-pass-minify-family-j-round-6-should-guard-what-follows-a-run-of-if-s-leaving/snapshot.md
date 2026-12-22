## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] name[5,6] ;[6,7] )[7,8] {[8,9] if[9,11] ([11,12] false[12,17] ||[17,19] !/~[19,20] ([20,21] name[21,22] </>/<=/>=[22,23] name[23,24] )[24,25] )[25,26] break[26,31] ;[31,32] name[32,33] ([33,34] )[34,35] }[35,36] if[36,38] ([38,39] false[39,44] ||[44,46] !/~[46,47] ([47,48] name[48,49] =[49,50] name[50,51] )[51,52] )[52,53] name[53,54] ([54,55] )[55,56] ;[56,57] else[57,61] name[62,63] ([63,64] )[64,65] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body[0]: ForStatement[0,36]
    test: Identifier[5,6] name="a"
    body: BlockStatement[8,36]
      body[0]: IfStatement[9,32]
        test: LogicalExpression[12,25] operator="||"
          left: Literal[12,17] value=false raw="false"
          right: UnaryExpression[19,25] prefix operator="!"
            argument: BinaryExpression[21,24] operator="<"
              left: Identifier[21,22] name="b"
              right: Identifier[23,24] name="c"
        consequent: BreakStatement[26,32]
      body[1]: ExpressionStatement[32,35]
        expression: CallExpression[32,35]
          callee: Identifier[32,33] name="d"
  body[1]: IfStatement[36,65]
    test: LogicalExpression[39,52] operator="||"
      left: Literal[39,44] value=false raw="false"
      right: UnaryExpression[46,52] prefix operator="!"
        argument: AssignmentExpression[48,51] operator="="
          left: Identifier[48,49] name="b"
          right: Identifier[50,51] name="c"
    consequent: ExpressionStatement[53,57]
      expression: CallExpression[53,56]
        callee: Identifier[53,54] name="a"
    alternate: ExpressionStatement[62,65]
      expression: CallExpression[62,65]
        callee: Identifier[62,63] name="d"
```

## prints {"mode":"beautify"}: code

```
for (;a;) {
  if (false || !(b < c)) break;
  d();
}
if (false || !(b = c)) a(); else d();
```

## prints {"mode":"minify"}: code

```
for(;a;){if(false||!(b<c))break;d()}if(false||!(b=c))a();else d();
```

## prints {"mode":"copy"}: code

```
for(;a;){if(false||!(b<c))break;d()}if(false||!(b=c))a();else d()
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
for(;a&&b<c;)d();!(b=c)?a():d();
```
