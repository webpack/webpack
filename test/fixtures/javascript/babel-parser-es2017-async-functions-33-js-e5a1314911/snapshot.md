## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] name[12,17] function[18,26] ([26,27] {[27,28] name[29,34] :[34,35] name[36,39] }[40,41] )[41,42] {[43,44] name[47,52] name[53,56] ;[56,57] }[58,59] ;[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: VariableDeclaration[0,60] kind="const"
    declarations: VariableDeclarator[6,59]
      id: Identifier[6,9] name="foo"
      init: FunctionExpression[12,59] async
        params: ObjectPattern[27,41]
          properties: Property[29,39] kind="init"
            key: Identifier[29,34] name="async"
            value: Identifier[36,39] name="bar"
        body: BlockStatement[43,59]
          body: ExpressionStatement[47,57]
            expression: AwaitExpression[47,56]
              argument: Identifier[53,56] name="baz"
```

## prints {"mode":"beautify"}: code

```
const foo =
  async function({ async: bar }) {
    await baz;
  };
```

## prints {"mode":"minify"}: code

```
const foo=async function({async:bar}){await baz};
```

## prints {"mode":"copy"}: code

```
const foo = async function({ async: bar }) {
  await baz;
};

```
