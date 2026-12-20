## tokenizes: tokens

```
name[0,5] ([6,7] name[7,8] =[9,10] ([11,12] {[12,13] name[14,19] :[19,20] name[21,22] }[23,24] )[24,25] =>[26,28] {[29,30] }[30,31] )[31,32] =>[33,35] {[36,37] }[37,38] ;[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ExpressionStatement[0,39]
    expression: ArrowFunctionExpression[0,38] async
      params: AssignmentPattern[7,31]
        left: Identifier[7,8] name="a"
        right: ArrowFunctionExpression[11,31]
          params: ObjectPattern[12,24]
            properties: Property[14,22] kind="init"
              key: Identifier[14,19] name="await"
              value: Identifier[21,22] name="x"
          body: BlockStatement[29,31]
      body: BlockStatement[36,38]
```

## prints {"mode":"beautify"}: code

```
async (a = ({ await: x }) => {}) => {};
```

## prints {"mode":"minify"}: code

```
async(a=({await:x})=>{})=>{};
```

## prints {"mode":"copy"}: code

```
async (a = ({ await: x }) => {}) => {};

```
