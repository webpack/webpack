## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[23,28] name[29,34] [[34,35] name[35,36] ][36,37] ;[37,38] name[41,46] name[47,52] .[52,53] name[53,54] +/-[55,56] name[57,62] name[63,68] ([68,69] name[69,70] )[70,71] ?[72,73] name[74,79] name[80,85] ?.[85,87] name[87,88] :[89,90] name[91,96] name[97,102] `[102,103] template[103,104] `[104,105] ;[105,106] }[107,108] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body: FunctionDeclaration[0,108] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,108]
      body[0]: ExpressionStatement[23,38]
        expression: AwaitExpression[23,37]
          argument: MemberExpression[29,37] computed
            object: Identifier[29,34] name="using"
            property: Identifier[35,36] name="x"
      body[1]: ExpressionStatement[41,106]
        expression: ConditionalExpression[41,105]
          test: BinaryExpression[41,71] operator="+"
            left: AwaitExpression[41,54]
              argument: MemberExpression[47,54]
                object: Identifier[47,52] name="using"
                property: Identifier[53,54] name="x"
            right: AwaitExpression[57,71]
              argument: CallExpression[63,71]
                callee: Identifier[63,68] name="using"
                arguments: Identifier[69,70] name="x"
          consequent: AwaitExpression[74,88]
            argument: ChainExpression[80,88]
              expression: MemberExpression[80,88] optional
                object: Identifier[80,85] name="using"
                property: Identifier[87,88] name="x"
          alternate: AwaitExpression[91,105]
            argument: TaggedTemplateExpression[97,105]
              tag: Identifier[97,102] name="using"
              quasi: TemplateLiteral[102,105]
                quasis: TemplateElement[103,104] value={"raw":"x","cooked":"x"} tail
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await using[x];
  await using.x + await using(x) ? await (using?.x) : await (using`x`);
}
```

## prints {"mode":"minify"}: code

```
async function f(){await using[x];await using.x+await using(x)?await(using?.x):await(using`x`)}
```

## prints {"mode":"copy"}: code

```
async function f() {
  await using[x];
  await using.x + await using(x) ? await using?.x : await using`x`;
}

```
