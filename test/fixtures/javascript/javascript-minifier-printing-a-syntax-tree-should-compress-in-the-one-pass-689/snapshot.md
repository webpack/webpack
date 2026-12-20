## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,16] ,[16,17] string[17,22|18,21]="max" )[22,23] ;[23,24] name[24,25] =[25,26] [[26,27] [[27,28] num[28,29] ][29,30] .[30,31] name[31,37] ([37,38] num[38,39] )[39,40] ,[40,41] name[41,45] .[45,46] name[46,49] ([49,50] num[50,51] ,[51,52] num[52,53] )[53,54] ][54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: ExpressionStatement[0,24]
    expression: CallExpression[0,23]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="Reflect"
        property: Identifier[8,11] name="get"
      arguments[0]: Identifier[12,16] name="Math"
      arguments[1]: Literal[17,22] value="max" raw="\"max\""
  body[1]: ExpressionStatement[24,55]
    expression: AssignmentExpression[24,55] operator="="
      left: Identifier[24,25] name="x"
      right: ArrayExpression[26,55]
        elements[0]: CallExpression[27,40]
          callee: MemberExpression[27,37]
            object: ArrayExpression[27,30]
              elements: Literal[28,29] value=1 raw="1"
            property: Identifier[31,37] name="concat"
          arguments: Literal[38,39] value=2 raw="2"
        elements[1]: CallExpression[41,54]
          callee: MemberExpression[41,49]
            object: Identifier[41,45] name="Math"
            property: Identifier[46,49] name="max"
          arguments[0]: Literal[50,51] value=1 raw="1"
          arguments[1]: Literal[52,53] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
Reflect.get(Math, "max");
x = [[1].concat(2), Math.max(1, 2)];
```

## prints {"mode":"minify"}: code

```
Reflect.get(Math,"max");x=[[1].concat(2),Math.max(1,2)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Reflect.get(Math,"max"),x=[[1,2],2];
```

## prints {"mode":"copy"}: code

```
Reflect.get(Math,"max");x=[[1].concat(2),Math.max(1,2)]
```
