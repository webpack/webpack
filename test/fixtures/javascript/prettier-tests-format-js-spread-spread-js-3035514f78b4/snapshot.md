## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] {[12,13] ...[14,17] ([17,18] name[18,19] ||[20,22] name[23,24] )[24,25] }[26,27] ;[27,28] const[29,34] name[35,39] =[40,41] {[42,43] ...[44,47] name[47,48] ||[49,51] name[52,53] }[54,55] ;[55,56] const[57,62] name[63,67] =[68,69] {[70,71] ...[72,75] ([75,76] name[76,77] ?[78,79] name[80,81] :[82,83] name[84,85] )[85,86] }[87,88] ;[88,89] name[91,96] ([97,98] )[98,99] =>[100,102] ([103,104] {[104,105] ...[106,109] ([109,110] name[110,115] name[116,119] )[119,120] }[121,122] )[122,123] ;[123,124] end=125
```

## parses: tree

```
Program[0,125] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="const"
    declarations: VariableDeclarator[6,27]
      id: Identifier[6,9] name="foo"
      init: ObjectExpression[12,27]
        properties: SpreadElement[14,25]
          argument: LogicalExpression[18,24] operator="||"
            left: Identifier[18,19] name="a"
            right: Identifier[23,24] name="b"
  body[1]: VariableDeclaration[29,56] kind="const"
    declarations: VariableDeclarator[35,55]
      id: Identifier[35,39] name="foo2"
      init: ObjectExpression[42,55]
        properties: SpreadElement[44,53]
          argument: LogicalExpression[47,53] operator="||"
            left: Identifier[47,48] name="a"
            right: Identifier[52,53] name="b"
  body[2]: VariableDeclaration[57,89] kind="const"
    declarations: VariableDeclarator[63,88]
      id: Identifier[63,67] name="foo3"
      init: ObjectExpression[70,88]
        properties: SpreadElement[72,86]
          argument: ConditionalExpression[76,85]
            test: Identifier[76,77] name="a"
            consequent: Identifier[80,81] name="b"
            alternate: Identifier[84,85] name="c"
  body[3]: ExpressionStatement[91,124]
    expression: ArrowFunctionExpression[91,123] expression async
      body: ObjectExpression[104,122]
        properties: SpreadElement[106,120]
          argument: AwaitExpression[110,119]
            argument: Identifier[116,119] name="foo"
```

## prints {"mode":"beautify"}: code

```
const foo = { ...a || b };
const foo2 = { ...a || b };
const foo3 = { ...a ? b : c };

async () => ({ ...await foo });
```

## prints {"mode":"minify"}: code

```
const foo={...a||b};const foo2={...a||b};const foo3={...a?b:c};async()=>({...await foo});
```

## prints {"mode":"copy"}: code

```
const foo = { ...(a || b) };
const foo2 = { ...a || b };
const foo3 = { ...(a ? b : c) };

async () => ({ ...(await foo) });

```
