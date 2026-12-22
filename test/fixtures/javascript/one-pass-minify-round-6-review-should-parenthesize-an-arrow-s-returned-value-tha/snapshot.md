## tokenizes: tokens

```
name[0,1] ([1,2] ([2,3] )[3,4] =>[4,6] {[6,7] return[7,13] [[13,14] {[14,15] name[15,20] :[20,21] num[21,22] }[22,23] ][23,24] [[24,25] num[25,26] ][26,27] .[27,28] name[28,35] }[35,36] ,[36,37] ([37,38] )[38,39] =>[39,41] {[41,42] return[42,48] [[48,49] {[49,50] name[50,55] :[55,56] num[56,57] }[57,58] ][58,59] [[59,60] num[60,61] ][61,62] }[62,63] )[63,64] ;[64,65] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body: ExpressionStatement[0,65]
    expression: CallExpression[0,64]
      callee: Identifier[0,1] name="g"
      arguments[0]: ArrowFunctionExpression[2,36]
        body: BlockStatement[6,36]
          body: ReturnStatement[7,35]
            argument: MemberExpression[13,35]
              object: MemberExpression[13,27] computed
                object: ArrayExpression[13,24]
                  elements: ObjectExpression[14,23]
                    properties: Property[15,22] kind="init"
                      key: Identifier[15,20] name="value"
                      value: Literal[21,22] value=1 raw="1"
                property: Literal[25,26] value=0 raw="0"
              property: Identifier[28,35] name="missing"
      arguments[1]: ArrowFunctionExpression[37,63]
        body: BlockStatement[41,63]
          body: ReturnStatement[42,62]
            argument: MemberExpression[48,62] computed
              object: ArrayExpression[48,59]
                elements: ObjectExpression[49,58]
                  properties: Property[50,57] kind="init"
                    key: Identifier[50,55] name="value"
                    value: Literal[56,57] value=1 raw="1"
              property: Literal[60,61] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
g(() => [{ value: 1 }][0].missing, () => [{ value: 1 }][0]);
```

## prints {"mode":"minify"}: code

```
g(()=>[{value:1}][0].missing,()=>[{value:1}][0]);
```

## prints {"mode":"copy"}: code

```
g(()=>{return[{value:1}][0].missing},()=>{return[{value:1}][0]});
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
g(()=>({value:1}.missing),()=>({value:1}));
```
