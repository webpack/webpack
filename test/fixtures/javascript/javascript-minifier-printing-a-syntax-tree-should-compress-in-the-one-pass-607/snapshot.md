## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] +/-[3,4] name[4,5] ;[5,6] if[6,8] ([8,9] name[9,10] )[10,11] name[11,12] +/-[12,13] name[13,14] ;[14,15] else[15,19] name[20,21] ([21,22] )[22,23] ;[23,24] function[24,32] name[33,34] ([34,35] )[35,36] {[36,37] name[37,38] =[38,39] name[39,40] +/-[40,41] name[41,42] ;[42,43] if[43,45] ([45,46] name[46,47] )[47,48] return[48,54] name[55,56] ;[56,57] return[57,63] name[64,65] }[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: AssignmentExpression[0,5] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[2,5] operator="+"
        left: Identifier[2,3] name="y"
        right: Identifier[4,5] name="c"
  body[1]: IfStatement[6,24]
    test: Identifier[9,10] name="x"
    consequent: ExpressionStatement[11,15]
      expression: BinaryExpression[11,14] operator="+"
        left: Identifier[11,12] name="y"
        right: Identifier[13,14] name="c"
    alternate: ExpressionStatement[20,24]
      expression: CallExpression[20,23]
        callee: Identifier[20,21] name="d"
  body[2]: FunctionDeclaration[24,66]
    id: Identifier[33,34] name="f"
    body: BlockStatement[36,66]
      body[0]: ExpressionStatement[37,43]
        expression: AssignmentExpression[37,42] operator="="
          left: Identifier[37,38] name="x"
          right: BinaryExpression[39,42] operator="+"
            left: Identifier[39,40] name="y"
            right: Identifier[41,42] name="c"
      body[1]: IfStatement[43,57]
        test: Identifier[46,47] name="x"
        consequent: ReturnStatement[48,57]
          argument: Identifier[55,56] name="a"
      body[2]: ReturnStatement[57,65]
        argument: Identifier[64,65] name="b"
```

## prints {"mode":"beautify"}: code

```
x = y + c;
if (x) y + c; else d();
function f() {
  x = y + c;
  if (x) return a;
  return b;
}
```

## prints {"mode":"minify"}: code

```
x=y+c;if(x)y+c;else d();function f(){x=y+c;if(x)return a;return b}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=y+c,x?y+c:d();function f(){return x=y+c,x?a:b}
```

## prints {"mode":"copy"}: code

```
x=y+c;if(x)y+c;else d();function f(){x=y+c;if(x)return a;return b}
```
