## tokenizes: tokens

```
name[0,5] function[6,14] name[15,17] ([17,18] )[18,19] {[20,21] ([24,25] name[25,26] =[27,28] name[29,34] num[35,36] )[36,37] ;[37,38] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40] async
    id: Identifier[15,17] name="fn"
    body: BlockStatement[20,40]
      body: ExpressionStatement[24,38]
        expression: AssignmentExpression[25,36] operator="="
          left: Identifier[25,26] name="x"
          right: AwaitExpression[29,36]
            argument: Literal[35,36] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
async function fn() {
  x = await 2;
}
```

## prints {"mode":"minify"}: code

```
async function fn(){x=await 2}
```

## prints {"mode":"copy"}: code

```
async function fn() {
  (x = await 2);
}
```
