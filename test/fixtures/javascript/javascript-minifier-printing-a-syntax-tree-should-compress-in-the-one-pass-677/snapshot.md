## tokenizes: tokens

```
name[0,4] .[4,5] name[5,9] ([9,10] num[10,11] )[11,12] ;[12,13] name[13,14] =[14,15] [[15,16] name[16,20] .[20,21] name[21,25] ([25,26] name[26,30] .[30,31] name[31,35] ([35,36] num[36,37] )[37,38] )[38,39] ,[39,40] ([40,41] num[41,45]=100000000000000000000 )[45,46] .[46,47] name[47,55] ([55,56] num[56,58] )[58,59] ,[59,60] ([60,61] num[61,63] )[63,64] .[64,65] name[65,73] ([73,74] num[74,76] )[76,77] ][77,78] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: CallExpression[0,12]
      callee: MemberExpression[0,9]
        object: Identifier[0,4] name="Math"
        property: Identifier[5,9] name="sqrt"
      arguments: Literal[10,11] value=2 raw="2"
  body[1]: ExpressionStatement[13,78]
    expression: AssignmentExpression[13,78] operator="="
      left: Identifier[13,14] name="x"
      right: ArrayExpression[15,78]
        elements[0]: CallExpression[16,39]
          callee: MemberExpression[16,25]
            object: Identifier[16,20] name="Math"
            property: Identifier[21,25] name="ceil"
          arguments: CallExpression[26,38]
            callee: MemberExpression[26,35]
              object: Identifier[26,30] name="Math"
              property: Identifier[31,35] name="sqrt"
            arguments: Literal[36,37] value=2 raw="2"
        elements[1]: CallExpression[40,59]
          callee: MemberExpression[40,55]
            object: Literal[41,45] value=100000000000000000000 raw="1e20"
            property: Identifier[47,55] name="toString"
          arguments: Literal[56,58] value=36 raw="36"
        elements[2]: CallExpression[60,77]
          callee: MemberExpression[60,73]
            object: Literal[61,63] value=35 raw="35"
            property: Identifier[65,73] name="toString"
          arguments: Literal[74,76] value=36 raw="36"
```

## prints {"mode":"beautify"}: code

```
Math.sqrt(2);
x = [Math.ceil(Math.sqrt(2)), 1e20.toString(36), 35..toString(36)];
```

## prints {"mode":"minify"}: code

```
Math.sqrt(2);x=[Math.ceil(Math.sqrt(2)),1e20.toString(36),35..toString(36)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[2,1e20.toString(36),"z"];
```

## prints {"mode":"copy"}: code

```
Math.sqrt(2);x=[Math.ceil(Math.sqrt(2)),(1e20).toString(36),(35).toString(36)]
```
