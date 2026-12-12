## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] name[7,8] ([8,9] delete[9,15] ([16,17] name[17,18] =[19,20] num[21,22] )[22,23] )[23,24] ;[24,25] name[26,27] =[28,29] delete[30,36] ([37,38] name[38,39] =[40,41] num[42,43] )[43,44] +/-[45,46] num[47,48] ;[48,49] name[50,51] =[52,53] [[54,55] delete[55,61] ([62,63] name[63,64] ,[64,65] name[66,67] )[67,68] ][68,69] ;[69,70] function[71,79] name[80,81] ([81,82] )[82,83] {[84,85] return[86,92] delete[93,99] ([100,101] name[101,102] =[103,104] num[105,106] )[106,107] ;[107,108] }[109,110] comment[111,190|113,190|111,113]// name[191,192] =[193,194] delete[195,201] name[202,203] .[203,204] name[204,205] ;[205,206] name[207,208] =[209,210] ([211,212] delete[212,218] ([219,220] name[220,221] =[222,223] num[224,225] )[225,226] )[226,227] .[227,228] name[228,229] ;[229,230] end=231
```

## parses: tree

```
Program[0,231] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[7,25]
    expression: CallExpression[7,24]
      callee: Identifier[7,8] name="f"
      arguments: UnaryExpression[9,23] prefix operator="delete"
        argument: AssignmentExpression[17,22] operator="="
          left: Identifier[17,18] name="a"
          right: Literal[21,22] value=1 raw="1"
  body[2]: ExpressionStatement[26,49]
    expression: AssignmentExpression[26,48] operator="="
      left: Identifier[26,27] name="x"
      right: BinaryExpression[30,48] operator="+"
        left: UnaryExpression[30,44] prefix operator="delete"
          argument: AssignmentExpression[38,43] operator="="
            left: Identifier[38,39] name="a"
            right: Literal[42,43] value=2 raw="2"
        right: Literal[47,48] value=1 raw="1"
  body[3]: ExpressionStatement[50,70]
    expression: AssignmentExpression[50,69] operator="="
      left: Identifier[50,51] name="y"
      right: ArrayExpression[54,69]
        elements: UnaryExpression[55,68] prefix operator="delete"
          argument: SequenceExpression[63,67]
            expressions[0]: Identifier[63,64] name="a"
            expressions[1]: Identifier[66,67] name="b"
  body[4]: FunctionDeclaration[71,110]
    id: Identifier[80,81] name="g"
    body: BlockStatement[84,110]
      body: ReturnStatement[86,108]
        argument: UnaryExpression[93,107] prefix operator="delete"
          argument: AssignmentExpression[101,106] operator="="
            left: Identifier[101,102] name="a"
            right: Literal[105,106] value=3 raw="3"
  body[5]: ExpressionStatement[191,206]
    expression: AssignmentExpression[191,205] operator="="
      left: Identifier[191,192] name="z"
      right: UnaryExpression[195,205] prefix operator="delete"
        argument: MemberExpression[202,205]
          object: Identifier[202,203] name="a"
          property: Identifier[204,205] name="b"
  body[6]: ExpressionStatement[207,230]
    expression: AssignmentExpression[207,229] operator="="
      left: Identifier[207,208] name="w"
      right: MemberExpression[211,229]
        object: UnaryExpression[212,226] prefix operator="delete"
          argument: AssignmentExpression[220,225] operator="="
            left: Identifier[220,221] name="a"
            right: Literal[224,225] value=4 raw="4"
        property: Identifier[228,229] name="c"
```

## prints {"mode":"beautify"}: code

```
var a;
f(delete (a = 1));
x = delete (a = 2) + 1;
y = [delete (a, b)];
function g() {
  return delete (a = 3);
}
z = delete a.b;
w = (delete (a = 4)).c;
```

## prints {"mode":"minify"}: code

```
var a;f(delete(a=1));x=delete(a=2)+1;y=[delete(a,b)];function g(){return delete(a=3)}z=delete a.b;w=(delete(a=4)).c;
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
var a;f((a=1,!0)),x=(a=2,!0)+1,y=[(b,!0)];function g(){return a=3,!0}z=delete a.b,w=(delete(a=4)).c;
```

## prints {"mode":"copy"}: code

```
var a;
f(delete (a = 1));
x = delete (a = 2) + 1;
y = [delete (a, b)];
function g() { return delete (a = 3); }
// A reference, or a place that parenthesizes a sequence apart, keeps `delete`.
z = delete a.b;
w = (delete (a = 4)).c;

```
