## tokenizes: tokens

```
name[0,1] =[1,2] !/~[2,3] ([3,4] ([4,5] name[5,6] &[6,7] num[7,8] )[8,9] ==/!=/===/!==[9,11] num[11,12] )[12,13] ;[13,14] name[14,15] =[15,16] !/~[16,17] ([17,18] ([18,19] name[19,20] &[20,21] num[21,22] )[22,23] ==/!=/===/!==[23,25] num[25,26] )[26,27] ;[27,28] name[28,29] =[29,30] +/-[30,31] ([31,32] ([32,33] name[33,34] &[34,35] num[35,36] )[36,37] ==/!=/===/!==[37,39] num[39,40] )[40,41] ;[41,42] function[42,50] name[51,52] ([52,53] )[53,54] {[54,55] return[55,61] num[62,63] ==/!=/===/!==[63,66] ([66,67] name[67,68] &[68,69] num[69,70] )[70,71] ?[71,72] name[72,73] ([73,74] )[74,75] :[75,76] !/~[76,77] num[77,78] }[78,79] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="x"
      right: UnaryExpression[2,13] prefix operator="!"
        argument: BinaryExpression[4,12] operator="=="
          left: BinaryExpression[5,8] operator="&"
            left: Identifier[5,6] name="e"
            right: Literal[7,8] value=6 raw="6"
          right: Literal[11,12] value=0 raw="0"
  body[1]: ExpressionStatement[14,28]
    expression: AssignmentExpression[14,27] operator="="
      left: Identifier[14,15] name="x"
      right: UnaryExpression[16,27] prefix operator="!"
        argument: BinaryExpression[18,26] operator="!="
          left: BinaryExpression[19,22] operator="&"
            left: Identifier[19,20] name="e"
            right: Literal[21,22] value=6 raw="6"
          right: Literal[25,26] value=0 raw="0"
  body[2]: ExpressionStatement[28,42]
    expression: AssignmentExpression[28,41] operator="="
      left: Identifier[28,29] name="x"
      right: UnaryExpression[30,41] prefix operator="-"
        argument: BinaryExpression[32,40] operator="=="
          left: BinaryExpression[33,36] operator="&"
            left: Identifier[33,34] name="e"
            right: Literal[35,36] value=6 raw="6"
          right: Literal[39,40] value=0 raw="0"
  body[3]: FunctionDeclaration[42,79]
    id: Identifier[51,52] name="f"
    body: BlockStatement[54,79]
      body: ReturnStatement[55,78]
        argument: ConditionalExpression[62,78]
          test: BinaryExpression[62,71] operator="==="
            left: Literal[62,63] value=0 raw="0"
            right: BinaryExpression[67,70] operator="&"
              left: Identifier[67,68] name="e"
              right: Literal[69,70] value=6 raw="6"
          consequent: CallExpression[72,75]
            callee: Identifier[72,73] name="g"
          alternate: UnaryExpression[76,78] prefix operator="!"
            argument: Literal[77,78] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
x = !((e & 6) == 0);
x = !((e & 6) != 0);
x = -((e & 6) == 0);
function f() {
  return 0 === (e & 6) ? g() : !0;
}
```

## prints {"mode":"minify"}: code

```
x=!((e&6)==0);x=!((e&6)!=0);x=-((e&6)==0);function f(){return 0===(e&6)?g():!0}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=!!(e&6),x=!(e&6),x=-((e&6)==0);function f(){return!!(e&6)||g()}
```

## prints {"mode":"copy"}: code

```
x=!((e&6)==0);x=!((e&6)!=0);x=-((e&6)==0);function f(){return 0===(e&6)?g():!0}
```
