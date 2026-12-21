## tokenizes: tokens

```
const[9,14] name[15,17] =[18,19] name[20,21] =>[22,24] name[25,26] ;[26,27] name[36,38] ([38,39] name[39,44] ([45,46] )[46,47] =>[48,50] name[51,56] num[57,58] )[58,59] ([59,60] )[60,61] ;[61,62] name[71,73] ([73,74] name[74,79] name[80,81] =>[82,84] name[85,90] name[91,98] .[98,99] name[99,102] ([102,103] num[103,104] )[104,105] )[105,106] ([106,107] )[107,108] ;[108,109] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body[0]: VariableDeclaration[9,27] kind="const"
    declarations: VariableDeclarator[15,26]
      id: Identifier[15,17] name="id"
      init: ArrowFunctionExpression[20,26] expression
        params: Identifier[20,21] name="x"
        body: Identifier[25,26] name="x"
  body[1]: ExpressionStatement[36,62]
    expression: CallExpression[36,61]
      callee: CallExpression[36,59]
        callee: Identifier[36,38] name="id"
        arguments: ArrowFunctionExpression[39,58] expression async
          body: AwaitExpression[51,58]
            argument: Literal[57,58] value=1 raw="1"
  body[2]: ExpressionStatement[71,109]
    expression: CallExpression[71,108]
      callee: CallExpression[71,106]
        callee: Identifier[71,73] name="id"
        arguments: ArrowFunctionExpression[74,105] expression async
          params: Identifier[80,81] name="x"
          body: AwaitExpression[85,105]
            argument: CallExpression[91,105]
              callee: MemberExpression[91,102]
                object: Identifier[91,98] name="console"
                property: Identifier[99,102] name="log"
              arguments: Literal[103,104] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
const id = (x) => x;
id(async () => await 1)();
id(async (x) => await console.log(2))();
```

## prints {"mode":"minify"}: code

```
const id=x=>x;id(async()=>await 1)();id(async x=>await console.log(2))();
```

## prints {"compress":{"defaults":false,"inline":true,"reduce_vars":true,"unused":true,"toplevel":true},"mangle":false,"mode":"minify"}: code

```
(async x=>await console.log(2))();
```

## prints {"mode":"copy"}: code

```

        const id = x => x;
        id(async () => await 1)();
        id(async x => await console.log(2))();
    
```
