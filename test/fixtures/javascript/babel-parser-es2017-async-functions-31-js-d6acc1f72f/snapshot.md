## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] name[12,17] ([18,19] {[19,20] name[21,26] :[26,27] name[28,31] }[32,33] )[33,34] =>[35,37] {[38,39] name[42,47] name[48,51] ;[51,52] }[53,54] ;[54,55] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: VariableDeclaration[0,55] kind="const"
    declarations: VariableDeclarator[6,54]
      id: Identifier[6,9] name="foo"
      init: ArrowFunctionExpression[12,54] async
        params: ObjectPattern[19,33]
          properties: Property[21,31] kind="init"
            key: Identifier[21,26] name="async"
            value: Identifier[28,31] name="bar"
        body: BlockStatement[38,54]
          body: ExpressionStatement[42,52]
            expression: AwaitExpression[42,51]
              argument: Identifier[48,51] name="baz"
```

## prints {"mode":"beautify"}: code

```
const foo =
  async ({ async: bar }) => {
    await baz;
  };
```

## prints {"mode":"minify"}: code

```
const foo=async({async:bar})=>{await baz};
```

## prints {"mode":"copy"}: code

```
const foo = async ({ async: bar }) => {
  await baz;
};

```
