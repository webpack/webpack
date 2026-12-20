## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] ,[5,6] ][6,7] ;[7,8] name[9,10] =[11,12] [[13,14] name[14,15] ,[15,16] ,[17,18] ][19,20] ;[20,21] name[22,23] =[24,25] [[26,27] ,[27,28] name[29,30] ][30,31] ;[31,32] name[33,34] =[35,36] [[37,38] name[38,39] ,[39,40] name[41,42] ,[42,43] ][43,44] ;[44,45] name[46,47] =[48,49] [[50,51] ...[51,54] name[54,55] ,[55,56] ...[57,60] name[60,61] ][61,62] ;[62,63] name[64,65] ([65,66] ...[66,69] name[69,70] )[70,71] ;[71,72] ([73,74] {[74,75] ...[76,79] name[79,80] ,[80,81] name[82,83] }[84,85] )[85,86] ;[86,87] [[88,89] ][89,90] ;[91,92] ([93,94] {[94,95] }[95,96] )[96,97] ;[97,98] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,7] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,7]
        elements: null
  body[1]: ExpressionStatement[9,21]
    expression: AssignmentExpression[9,20] operator="="
      left: Identifier[9,10] name="y"
      right: ArrayExpression[13,20]
        elements[0]: Identifier[14,15] name="a"
        elements[1]: null
  body[2]: ExpressionStatement[22,32]
    expression: AssignmentExpression[22,31] operator="="
      left: Identifier[22,23] name="z"
      right: ArrayExpression[26,31]
        elements[0]: null
        elements[1]: Identifier[29,30] name="a"
  body[3]: ExpressionStatement[33,45]
    expression: AssignmentExpression[33,44] operator="="
      left: Identifier[33,34] name="w"
      right: ArrayExpression[37,44]
        elements[0]: Identifier[38,39] name="a"
        elements[1]: Identifier[41,42] name="b"
  body[4]: ExpressionStatement[46,63]
    expression: AssignmentExpression[46,62] operator="="
      left: Identifier[46,47] name="v"
      right: ArrayExpression[50,62]
        elements[0]: SpreadElement[51,55]
          argument: Identifier[54,55] name="a"
        elements[1]: SpreadElement[57,61]
          argument: Identifier[60,61] name="b"
  body[5]: ExpressionStatement[64,72]
    expression: CallExpression[64,71]
      callee: Identifier[64,65] name="f"
      arguments: SpreadElement[66,70]
        argument: Identifier[69,70] name="a"
  body[6]: ExpressionStatement[73,87]
    expression: ObjectExpression[74,85]
      properties[0]: SpreadElement[76,80]
        argument: Identifier[79,80] name="a"
      properties[1]: Property[82,83] shorthand kind="init"
        key: Identifier[82,83] name="b"
        value: Identifier[82,83] name="b"
  body[7]: ExpressionStatement[88,92]
    expression: ArrayExpression[88,90]
  body[8]: ExpressionStatement[93,98]
    expression: ObjectExpression[94,96]
```

## prints {"mode":"beautify"}: code

```
x = [,];
y = [a, ,];
z = [, a];
w = [a, b];
v = [...a, ...b];
f(...a);
({ ...a, b: b });
[];
({});
```

## prints {"mode":"minify"}: code

```
x=[,];y=[a,,];z=[,a];w=[a,b];v=[...a,...b];f(...a);({...a,b:b});[];({});
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
x=[,],y=[a,,],z=[,a],w=[a,b],v=[...a,...b],f(...a),{...a},b;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
x=[,],y=[a,,],z=[,a],w=[a,b],v=[...a,...b],f(...a),{...a},b;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
x=[,],y=[a,,],z=[,a],w=[a,b],v=[...a,...b],f(...a),{...a},b;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
x=[,],y=[a,,],z=[,a],w=[a,b],v=[...a,...b],f(...a),({...a}),b

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
x=[,],y=[a,,],z=[,a],w=[a,b],v=[...a,...b],f(...a),{...a},b;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
x=[,],y=[a,,],z=[,a],w=[a,b],v=[...a,...b],f(...a),{...a},b;
```

## prints {"mode":"copy"}: code

```
x = [,]; y = [a, , ]; z = [, a]; w = [a, b,]; v = [...a, ...b]; f(...a); ({ ...a, b }); [] ; ({});
```
