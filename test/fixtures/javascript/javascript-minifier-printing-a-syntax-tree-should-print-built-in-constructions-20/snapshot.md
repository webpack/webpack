## tokenizes: tokens

```
name[0,6] ([6,7] name[7,8] )[8,9] ([9,10] num[10,11] ,[11,12] num[12,13] )[13,14] ;[14,15] name[15,21] ([21,22] name[22,23] .[23,24] name[24,25] )[25,26] ([26,27] name[27,28] )[28,29] ;[29,30] name[30,36] ([36,37] name[37,38] [[38,39] name[39,40] ][40,41] )[41,42] `[42,43] template[43,44] `[44,45] ;[45,46] function[46,54] name[55,56] ([56,57] name[57,58] )[58,59] {[59,60] name[60,66] ([66,67] name[67,68] )[68,69] ([69,70] num[70,71] )[71,72] }[72,73] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: CallExpression[0,14]
      callee: CallExpression[0,9]
        callee: Identifier[0,6] name="Object"
        arguments: Identifier[7,8] name="f"
      arguments[0]: Literal[10,11] value=1 raw="1"
      arguments[1]: Literal[12,13] value=2 raw="2"
  body[1]: ExpressionStatement[15,30]
    expression: CallExpression[15,29]
      callee: CallExpression[15,26]
        callee: Identifier[15,21] name="Object"
        arguments: MemberExpression[22,25]
          object: Identifier[22,23] name="a"
          property: Identifier[24,25] name="b"
      arguments: Identifier[27,28] name="x"
  body[2]: ExpressionStatement[30,46]
    expression: TaggedTemplateExpression[30,45]
      tag: CallExpression[30,42]
        callee: Identifier[30,36] name="Object"
        arguments: MemberExpression[37,41] computed
          object: Identifier[37,38] name="a"
          property: Identifier[39,40] name="b"
      quasi: TemplateLiteral[42,45]
        quasis: TemplateElement[43,44] value={"raw":"x","cooked":"x"} tail
  body[3]: FunctionDeclaration[46,73]
    id: Identifier[55,56] name="k"
    params: Identifier[57,58] name="f"
    body: BlockStatement[59,73]
      body: ExpressionStatement[60,72]
        expression: CallExpression[60,72]
          callee: CallExpression[60,69]
            callee: Identifier[60,66] name="Object"
            arguments: Identifier[67,68] name="f"
          arguments: Literal[70,71] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Object(f)(1, 2);
Object(a.b)(x);
Object(a[b])`x`;
function k(f) {
  Object(f)(1);
}
```

## prints {"mode":"minify"}: code

```
Object(f)(1,2);Object(a.b)(x);Object(a[b])`x`;function k(f){Object(f)(1)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f(1,2),(0,a.b)(x),(0,a[b])`x`;function k(b){b(1)}
```

## prints {"mode":"copy"}: code

```
Object(f)(1,2);Object(a.b)(x);Object(a[b])`x`;function k(f){Object(f)(1)}
```
