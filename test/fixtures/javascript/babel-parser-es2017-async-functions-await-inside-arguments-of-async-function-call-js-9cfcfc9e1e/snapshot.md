## tokenizes: tokens

```
name[0,5] function[6,14] name[15,17] ([17,18] )[18,19] {[20,21] name[24,29] ([29,30] name[30,31] =[32,33] name[34,39] num[40,41] )[41,42] ;[42,43] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[0,45] async
    id: Identifier[15,17] name="fn"
    body: BlockStatement[20,45]
      body: ExpressionStatement[24,43]
        expression: CallExpression[24,42]
          callee: Identifier[24,29] name="async"
          arguments: AssignmentExpression[30,41] operator="="
            left: Identifier[30,31] name="x"
            right: AwaitExpression[34,41]
              argument: Literal[40,41] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
async function fn() {
  async(x = await 2);
}
```

## prints {"mode":"minify"}: code

```
async function fn(){async(x=await 2)}
```
