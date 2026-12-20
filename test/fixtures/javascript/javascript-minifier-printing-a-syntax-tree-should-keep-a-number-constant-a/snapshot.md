## tokenizes: tokens

```
[[0,1] name[1,7] .[7,8] name[8,25] ][25,26] =[26,27] [[27,28] num[28,29] ][29,30] ;[30,31] ([31,32] {[32,33] name[33,34] :[34,35] name[35,41] .[41,42] name[42,59] }[59,60] =[60,61] {[61,62] name[62,63] :[63,64] num[64,65] }[65,66] )[66,67] ;[67,68] [[68,69] ...[69,72] name[72,78] .[78,79] name[79,96] ][96,97] =[97,98] [[98,99] num[99,100] ][100,101] ;[101,102] for[102,105] ([105,106] [[106,107] name[107,113] .[113,114] name[114,131] ][131,132] name[133,135] [[136,137] [[137,138] num[138,139] ][139,140] ][140,141] )[141,142] ;[142,143] name[143,149] .[149,150] name[150,153] ++/--[153,155] ;[155,156] name[156,159] name[160,161] ;[161,162] ([162,163] {[163,164] [[164,165] name[165,171] .[171,172] name[172,189] ][189,190] :[190,191] name[191,192] =[192,193] name[193,199] .[199,200] name[200,217] }[217,218] =[218,219] {[219,220] }[220,221] )[221,222] ;[222,223] name[223,224] ([224,225] name[225,231] .[231,232] name[232,235] )[235,236] end=236
```

## parses: tree

```
Program[0,236] sourceType="module"
  body[0]: ExpressionStatement[0,31]
    expression: AssignmentExpression[0,30] operator="="
      left: ArrayPattern[0,26]
        elements: MemberExpression[1,25]
          object: Identifier[1,7] name="Number"
          property: Identifier[8,25] name="POSITIVE_INFINITY"
      right: ArrayExpression[27,30]
        elements: Literal[28,29] value=7 raw="7"
  body[1]: ExpressionStatement[31,68]
    expression: AssignmentExpression[32,66] operator="="
      left: ObjectPattern[32,60]
        properties: Property[33,59] kind="init"
          key: Identifier[33,34] name="v"
          value: MemberExpression[35,59]
            object: Identifier[35,41] name="Number"
            property: Identifier[42,59] name="NEGATIVE_INFINITY"
      right: ObjectExpression[61,66]
        properties: Property[62,65] kind="init"
          key: Identifier[62,63] name="v"
          value: Literal[64,65] value=1 raw="1"
  body[2]: ExpressionStatement[68,102]
    expression: AssignmentExpression[68,101] operator="="
      left: ArrayPattern[68,97]
        elements: RestElement[69,96]
          argument: MemberExpression[72,96]
            object: Identifier[72,78] name="Number"
            property: Identifier[79,96] name="POSITIVE_INFINITY"
      right: ArrayExpression[98,101]
        elements: Literal[99,100] value=7 raw="7"
  body[3]: ForOfStatement[102,143]
    left: ArrayPattern[106,132]
      elements: MemberExpression[107,131]
        object: Identifier[107,113] name="Number"
        property: Identifier[114,131] name="POSITIVE_INFINITY"
    right: ArrayExpression[136,141]
      elements: ArrayExpression[137,140]
        elements: Literal[138,139] value=7 raw="7"
    body: EmptyStatement[142,143]
  body[4]: ExpressionStatement[143,156]
    expression: UpdateExpression[143,155] operator="++"
      argument: MemberExpression[143,153]
        object: Identifier[143,149] name="Number"
        property: Identifier[150,153] name="NaN"
  body[5]: VariableDeclaration[156,162] kind="let"
    declarations: VariableDeclarator[160,161]
      id: Identifier[160,161] name="v"
  body[6]: ExpressionStatement[162,223]
    expression: AssignmentExpression[163,221] operator="="
      left: ObjectPattern[163,218]
        properties: Property[164,217] computed kind="init"
          key: MemberExpression[165,189]
            object: Identifier[165,171] name="Number"
            property: Identifier[172,189] name="POSITIVE_INFINITY"
          value: AssignmentPattern[191,217]
            left: Identifier[191,192] name="v"
            right: MemberExpression[193,217]
              object: Identifier[193,199] name="Number"
              property: Identifier[200,217] name="NEGATIVE_INFINITY"
      right: ObjectExpression[219,221]
  body[7]: ExpressionStatement[223,236]
    expression: CallExpression[223,236]
      callee: Identifier[223,224] name="g"
      arguments: MemberExpression[225,235]
        object: Identifier[225,231] name="Number"
        property: Identifier[232,235] name="NaN"
```

## prints {"mode":"beautify"}: code

```
[Number.POSITIVE_INFINITY] = [7];
({ v: Number.NEGATIVE_INFINITY } = { v: 1 });
[...Number.POSITIVE_INFINITY] = [7];
for ([Number.POSITIVE_INFINITY] of [[7]]) ;
Number.NaN++;
let v;
({ [Number.POSITIVE_INFINITY]: v = Number.NEGATIVE_INFINITY } = {});
g(Number.NaN);
```

## prints {"mode":"minify"}: code

```
[Number.POSITIVE_INFINITY]=[7];({v:Number.NEGATIVE_INFINITY}={v:1});[...Number.POSITIVE_INFINITY]=[7];for([Number.POSITIVE_INFINITY]of[[7]]);Number.NaN++;let v;({[Number.POSITIVE_INFINITY]:v=Number.NEGATIVE_INFINITY}={});g(Number.NaN);
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
[Number.POSITIVE_INFINITY]=[7],({v:Number.NEGATIVE_INFINITY}={v:1}),[...Number.POSITIVE_INFINITY]=[7];for([Number.POSITIVE_INFINITY]of[[7]]);Number.NaN++;let v;({[1/0]:v=-1/0}={}),g(NaN);
```

## prints {"mode":"copy"}: code

```
[Number.POSITIVE_INFINITY]=[7];({v:Number.NEGATIVE_INFINITY}={v:1});[...Number.POSITIVE_INFINITY]=[7];for([Number.POSITIVE_INFINITY] of [[7]]);Number.NaN++;let v;({[Number.POSITIVE_INFINITY]:v=Number.NEGATIVE_INFINITY}={});g(Number.NaN)
```
