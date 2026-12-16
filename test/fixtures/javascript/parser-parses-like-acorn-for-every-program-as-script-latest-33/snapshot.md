## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] name[4,5] )[5,6] =>[7,9] name[10,11] +/-[12,13] name[14,15] ;[15,16] name[17,18] =>[19,21] {[22,23] return[24,30] name[31,32] }[33,34] ;[34,35] name[36,41] ([42,43] name[43,44] )[44,45] =>[46,48] name[49,54] name[55,56] ;[56,57] name[58,63] name[64,65] =>[66,68] name[69,70] ;[70,71] ([72,73] )[73,74] =>[75,77] {[78,79] }[79,80] ;[80,81] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: ArrowFunctionExpression[0,15] expression
      params[0]: Identifier[1,2] name="a"
      params[1]: Identifier[4,5] name="b"
      body: BinaryExpression[10,15] operator="+"
        left: Identifier[10,11] name="a"
        right: Identifier[14,15] name="b"
  body[1]: ExpressionStatement[17,35]
    expression: ArrowFunctionExpression[17,34]
      params: Identifier[17,18] name="a"
      body: BlockStatement[22,34]
        body: ReturnStatement[24,32]
          argument: Identifier[31,32] name="a"
  body[2]: ExpressionStatement[36,57]
    expression: ArrowFunctionExpression[36,56] expression async
      params: Identifier[43,44] name="a"
      body: AwaitExpression[49,56]
        argument: Identifier[55,56] name="a"
  body[3]: ExpressionStatement[58,71]
    expression: ArrowFunctionExpression[58,70] expression async
      params: Identifier[64,65] name="a"
      body: Identifier[69,70] name="a"
  body[4]: ExpressionStatement[72,81]
    expression: ArrowFunctionExpression[72,80]
      body: BlockStatement[78,80]
```

## prints {"mode":"beautify"}: code

```
(a, b) => a + b;
(a) => a;
async (a) => await a;
async (a) => a;
() => {};
```

## prints {"mode":"minify"}: code

```
(a,b)=>a+b;a=>a;async a=>await a;async a=>a;()=>{};
```

## prints {"mode":"copy"}: code

```
(a, b) => a + b; a => { return a }; async (a) => await a; async a => a; () => {};
```
