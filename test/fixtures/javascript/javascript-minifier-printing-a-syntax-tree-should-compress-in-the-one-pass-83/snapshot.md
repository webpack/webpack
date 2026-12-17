## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] void[6,10] num[11,12] &&[12,14] ([14,15] void[15,19] num[20,21] )[21,22] .[22,23] name[23,24] ||[24,26] function[26,34] ([34,35] )[35,36] {[36,37] return[37,43] num[44,45] }[45,46] ;[46,47] name[47,48] ([48,49] name[49,50] )[50,51] ;[51,52] name[52,53] =[53,54] ([54,55] num[55,56] &&[56,58] name[58,67] .[67,68] name[68,69] )[69,70] ||[70,72] name[72,73] ;[73,74] name[74,75] =[75,76] ([76,77] num[77,78] ||[78,80] name[80,89] .[89,90] name[90,91] )[91,92] &&[92,94] name[94,95] ;[95,96] name[96,105] .[105,106] name[106,107] end=107
```

## parses: tree

```
Program[0,107] sourceType="module"
  body[0]: VariableDeclaration[0,47] kind="var"
    declarations: VariableDeclarator[4,46]
      id: Identifier[4,5] name="Q"
      init: LogicalExpression[6,46] operator="||"
        left: LogicalExpression[6,24] operator="&&"
          left: UnaryExpression[6,12] prefix operator="void"
            argument: Literal[11,12] value=0 raw="0"
          right: MemberExpression[14,24]
            object: UnaryExpression[15,21] prefix operator="void"
              argument: Literal[20,21] value=0 raw="0"
            property: Identifier[23,24] name="x"
        right: FunctionExpression[26,46]
          body: BlockStatement[36,46]
            body: ReturnStatement[37,45]
              argument: Literal[44,45] value=1 raw="1"
  body[1]: ExpressionStatement[47,52]
    expression: CallExpression[47,51]
      callee: Identifier[47,48] name="g"
      arguments: Identifier[49,50] name="Q"
  body[2]: ExpressionStatement[52,74]
    expression: AssignmentExpression[52,73] operator="="
      left: Identifier[52,53] name="x"
      right: LogicalExpression[54,73] operator="||"
        left: LogicalExpression[55,69] operator="&&"
          left: Literal[55,56] value=0 raw="0"
          right: MemberExpression[58,69]
            object: Identifier[58,67] name="undefined"
            property: Identifier[68,69] name="a"
        right: Identifier[72,73] name="f"
  body[3]: ExpressionStatement[74,96]
    expression: AssignmentExpression[74,95] operator="="
      left: Identifier[74,75] name="x"
      right: LogicalExpression[76,95] operator="&&"
        left: LogicalExpression[77,91] operator="||"
          left: Literal[77,78] value=1 raw="1"
          right: MemberExpression[80,91]
            object: Identifier[80,89] name="undefined"
            property: Identifier[90,91] name="a"
        right: Identifier[94,95] name="f"
  body[4]: ExpressionStatement[96,107]
    expression: MemberExpression[96,107]
      object: Identifier[96,105] name="undefined"
      property: Identifier[106,107] name="a"
```

## prints {"mode":"beautify"}: code

```
var Q =
  void 0 && (void 0).x ||
  function () {
    return 1;
  };
g(Q);
x = 0 && undefined.a || f;
x = (1 || undefined.a) && f;
undefined.a;
```

## prints {"mode":"minify"}: code

```
var Q=void 0&&(void 0).x||function(){return 1};g(Q);x=0&&undefined.a||f;x=(1||undefined.a)&&f;undefined.a;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
var Q=function(){return 1};g(Q),x=f,x=f,(void 0).a;
```

## prints {"mode":"copy"}: code

```
var Q=void 0&&(void 0).x||function(){return 1};g(Q);x=(0&&undefined.a)||f;x=(1||undefined.a)&&f;undefined.a
```
