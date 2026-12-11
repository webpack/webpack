## tokenizes: tokens

```
name[0,7] [[7,8] string[8,13|9,12]="get" ][13,14] ([14,15] name[15,19] ,[19,20] string[20,25|21,24]="abs" )[25,26] ;[26,27] name[27,33] [[33,34] num[34,35] ][35,36] ([36,37] name[37,41] )[41,42] ;[42,43] name[43,44] =[44,45] name[45,49] .[49,50] name[50,53] ([53,54] +/-[54,55] num[55,56] )[56,57] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body[0]: ExpressionStatement[0,27]
    expression: CallExpression[0,26]
      callee: MemberExpression[0,14] computed
        object: Identifier[0,7] name="Reflect"
        property: Literal[8,13] value="get" raw="\"get\""
      arguments[0]: Identifier[15,19] name="Math"
      arguments[1]: Literal[20,25] value="abs" raw="\"abs\""
  body[1]: ExpressionStatement[27,43]
    expression: CallExpression[27,42]
      callee: MemberExpression[27,36] computed
        object: Identifier[27,33] name="Object"
        property: Literal[34,35] value=1 raw="1"
      arguments: Identifier[37,41] name="Math"
  body[2]: ExpressionStatement[43,57]
    expression: AssignmentExpression[43,57] operator="="
      left: Identifier[43,44] name="x"
      right: CallExpression[45,57]
        callee: MemberExpression[45,53]
          object: Identifier[45,49] name="Math"
          property: Identifier[50,53] name="abs"
        arguments: UnaryExpression[54,56] prefix operator="-"
          argument: Literal[55,56] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Reflect["get"](Math, "abs");
Object[1](Math);
x = Math.abs(-1);
```

## prints {"mode":"minify"}: code

```
Reflect["get"](Math,"abs");Object[1](Math);x=Math.abs(-1);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Reflect.get(Math,"abs"),Object[1](Math),x=1;
```

## prints {"mode":"copy"}: code

```
Reflect["get"](Math,"abs");Object[1](Math);x=Math.abs(-1)
```
