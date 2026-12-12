## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] name[12,17] function[18,26] ([26,27] {[27,28] name[29,34] =[35,36] name[37,40] }[41,42] )[42,43] {[44,45] name[48,53] name[54,57] ;[57,58] }[59,60] ;[60,61] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: VariableDeclaration[0,61] kind="const"
    declarations: VariableDeclarator[6,60]
      id: Identifier[6,9] name="foo"
      init: FunctionExpression[12,60] async
        params: ObjectPattern[27,42]
          properties: Property[29,40] shorthand kind="init"
            key: Identifier[29,34] name="async"
            value: AssignmentPattern[29,40]
              left: Identifier[29,34] name="async"
              right: Identifier[37,40] name="bar"
        body: BlockStatement[44,60]
          body: ExpressionStatement[48,58]
            expression: AwaitExpression[48,57]
              argument: Identifier[54,57] name="baz"
```

## prints {"mode":"beautify"}: code

```
const foo =
  async function({ async = bar }) {
    await baz;
  };
```

## prints {"mode":"minify"}: code

```
const foo=async function({async=bar}){await baz};
```

## prints {"mode":"copy"}: code

```
const foo = async function({ async = bar }) {
  await baz;
};

```
