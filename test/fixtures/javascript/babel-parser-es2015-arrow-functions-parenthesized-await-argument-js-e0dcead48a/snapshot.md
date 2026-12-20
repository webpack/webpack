## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[23,28] ([29,30] ([30,31] )[31,32] =>[33,35] {[36,37] }[37,38] )[38,39] ;[39,40] name[43,48] ([49,50] name[50,51] =>[52,54] {[55,56] }[56,57] )[57,58] ;[58,59] }[60,61] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: FunctionDeclaration[0,61] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,61]
      body[0]: ExpressionStatement[23,40]
        expression: AwaitExpression[23,39]
          argument: ArrowFunctionExpression[30,38]
            body: BlockStatement[36,38]
      body[1]: ExpressionStatement[43,59]
        expression: AwaitExpression[43,58]
          argument: ArrowFunctionExpression[50,57]
            params: Identifier[50,51] name="x"
            body: BlockStatement[55,57]
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await (() => {});
  await ((x) => {});
}
```

## prints {"mode":"minify"}: code

```
async function f(){await(()=>{});await(x=>{})}
```

## prints {"mode":"copy"}: code

```
async function f() {
  await (() => {});
  await (x => {});
}

```
