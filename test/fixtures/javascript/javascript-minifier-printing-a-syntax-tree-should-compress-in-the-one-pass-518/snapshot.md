## tokenizes: tokens

```
name[0,1] =[1,2] num[2,3] +/-[3,4] comment[4,9|6,7|4,6]/* +/-[9,10] name[10,13] ;[13,14] name[14,15] =[15,16] comment[16,21|18,19|16,18]/* void[21,25] num[26,27] ==/!=/===/!==[27,29] name[29,32] ;[32,33] function[33,41] *[41,42] name[42,43] ([43,44] )[44,45] {[45,46] name[46,51] comment[51,56|53,54|51,53]/* void[56,60] num[61,62] }[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="v"
      right: BinaryExpression[2,13] operator="-"
        left: Literal[2,3] value=1 raw="1"
        right: UnaryExpression[9,13] prefix operator="+"
          argument: Identifier[10,13] name="foo"
  body[1]: ExpressionStatement[14,33]
    expression: AssignmentExpression[14,32] operator="="
      left: Identifier[14,15] name="v"
      right: BinaryExpression[21,32] operator="!="
        left: UnaryExpression[21,27] prefix operator="void"
          argument: Literal[26,27] value=0 raw="0"
        right: Identifier[29,32] name="foo"
  body[2]: FunctionDeclaration[33,63] generator
    id: Identifier[42,43] name="g"
    body: BlockStatement[45,63]
      body: ExpressionStatement[46,62]
        expression: YieldExpression[46,62]
          argument: UnaryExpression[56,62] prefix operator="void"
            argument: Literal[61,62] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
v = 1 - +foo;
v = void 0 != foo;
function* g() {
  yield void 0;
}
```

## prints {"mode":"minify"}: code

```
v=1-+foo;v=void 0!=foo;function*g(){yield void 0}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"format":{"comments":"all"}}: code

```
v=1-/*c*/+foo,v=/*d*/void 0!=foo;function*g(){/*e*/yield void 0}
```

## prints {"mode":"copy"}: code

```
v=1-/*c*/+foo;v=/*d*/void 0!=foo;function*g(){yield/*e*/void 0}
```
