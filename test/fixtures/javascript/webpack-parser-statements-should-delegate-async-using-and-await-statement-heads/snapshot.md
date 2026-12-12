## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[21,26] name[27,28] ([28,29] )[29,30] ;[30,31] }[32,33] name[34,39] ([40,41] )[41,42] =>[43,45] num[46,47] ;[47,48] name[49,54] ?.[54,56] name[56,57] ;[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body[0]: FunctionDeclaration[0,33] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,33]
      body: ExpressionStatement[21,31]
        expression: AwaitExpression[21,30]
          argument: CallExpression[27,30]
            callee: Identifier[27,28] name="g"
  body[1]: ExpressionStatement[34,48]
    expression: ArrowFunctionExpression[34,47] expression async
      body: Literal[46,47] value=1 raw="1"
  body[2]: ExpressionStatement[49,58]
    expression: ChainExpression[49,57]
      expression: MemberExpression[49,57] optional
        object: Identifier[49,54] name="using"
        property: Identifier[56,57] name="x"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await g();
}
async () => 1;
using?.x;
```

## prints {"mode":"minify"}: code

```
async function f(){await g()}async()=>1;using?.x;
```

## prints {"mode":"copy"}: code

```
async function f() { await g(); } async () => 1; using?.x;
```
