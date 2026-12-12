## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] name[12,17] ([18,19] {[19,20] name[21,26] =[27,28] name[29,32] }[33,34] )[34,35] =>[36,38] {[39,40] name[43,48] name[49,52] ;[52,53] }[54,55] ;[55,56] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: VariableDeclaration[0,56] kind="const"
    declarations: VariableDeclarator[6,55]
      id: Identifier[6,9] name="foo"
      init: ArrowFunctionExpression[12,55] async
        params: ObjectPattern[19,34]
          properties: Property[21,32] shorthand kind="init"
            key: Identifier[21,26] name="async"
            value: AssignmentPattern[21,32]
              left: Identifier[21,26] name="async"
              right: Identifier[29,32] name="bar"
        body: BlockStatement[39,55]
          body: ExpressionStatement[43,53]
            expression: AwaitExpression[43,52]
              argument: Identifier[49,52] name="baz"
```

## prints {"mode":"beautify"}: code

```
const foo =
  async ({ async = bar }) => {
    await baz;
  };
```

## prints {"mode":"minify"}: code

```
const foo=async({async=bar})=>{await baz};
```

## prints {"mode":"copy"}: code

```
const foo = async ({ async = bar }) => {
  await baz;
};

```
