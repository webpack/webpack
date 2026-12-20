## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,20] )[20,21] {[22,23] name[24,29] ([30,31] name[31,38] )[38,39] ;[39,40] }[41,42] function[44,52] name[53,54] ([54,55] )[55,56] {[57,58] return[61,67] name[68,73] ([74,75] num[75,76] )[76,77] }[78,79] ([81,82] )[82,83] =>[84,86] {[87,88] name[89,94] ([95,96] name[96,97] )[97,98] }[99,100] ;[100,101] function[103,111] name[112,116] ([116,117] )[117,118] {[119,120] name[123,128] ([131,132] name[132,135] )[135,136] ;[136,137] }[138,139] export[141,147] class[148,153] name[154,155] {[156,157] name[160,161] =[162,163] name[164,169] ([170,171] num[171,172] )[172,173] ;[173,174] }[175,176] name[178,183] ([184,185] num[185,186] )[186,187] ;[187,188] end=189
```

## parses: tree

```
Program[0,189] sourceType="module"
  body[0]: FunctionDeclaration[0,42]
    id: Identifier[9,12] name="foo"
    params: Identifier[13,20] name="promise"
    body: BlockStatement[22,42]
      body: ExpressionStatement[24,40]
        expression: CallExpression[24,39]
          callee: Identifier[24,29] name="await"
          arguments: Identifier[31,38] name="promise"
  body[1]: FunctionDeclaration[44,79]
    id: Identifier[53,54] name="a"
    body: BlockStatement[57,79]
      body: ReturnStatement[61,77]
        argument: CallExpression[68,77]
          callee: Identifier[68,73] name="await"
          arguments: Literal[75,76] value=1 raw="1"
  body[2]: ExpressionStatement[81,101]
    expression: ArrowFunctionExpression[81,100]
      body: BlockStatement[87,100]
        body: ExpressionStatement[89,98]
          expression: CallExpression[89,98]
            callee: Identifier[89,94] name="await"
            arguments: Identifier[96,97] name="x"
  body[3]: FunctionDeclaration[103,139]
    id: Identifier[112,116] name="foo2"
    body: BlockStatement[119,139]
      body: ExpressionStatement[123,137]
        expression: CallExpression[123,136]
          callee: Identifier[123,128] name="await"
          arguments: Identifier[132,135] name="foo"
  body[4]: ExportNamedDeclaration[141,176]
    declaration: ClassDeclaration[148,176]
      id: Identifier[154,155] name="C"
      body: ClassBody[156,176]
        body: PropertyDefinition[160,174]
          key: Identifier[160,161] name="p"
          value: CallExpression[164,173]
            callee: Identifier[164,169] name="await"
            arguments: Literal[171,172] value=0 raw="0"
  body[5]: ExpressionStatement[178,188]
    expression: AwaitExpression[178,187]
      argument: Literal[185,186] value=0 raw="0"
```

## parses: errors

```
warning[24,29]:await-not-in-async-context warning[24,29]:unexpected-reserved-word warning[68,73]:await-not-in-async-context warning[68,73]:unexpected-reserved-word warning[89,94]:await-not-in-async-context warning[89,94]:unexpected-reserved-word warning[123,128]:await-not-in-async-context warning[123,128]:unexpected-reserved-word warning[164,169]:await-not-in-async-context warning[164,169]:unexpected-reserved-word
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:24)
```
