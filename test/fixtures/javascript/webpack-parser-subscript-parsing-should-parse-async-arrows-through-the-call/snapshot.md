## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,15] ([16,17] name[17,18] ,[18,19] name[20,21] =[22,23] num[24,25] )[25,26] =>[27,29] name[30,31] +/-[32,33] name[34,35] ;[35,36] name[37,42] ([42,43] num[43,44] ,[44,45] num[46,47] )[47,48] ;[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body[0]: VariableDeclaration[0,36] kind="const"
    declarations: VariableDeclarator[6,35]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[10,35] expression async
        params[0]: Identifier[17,18] name="a"
        params[1]: AssignmentPattern[20,25]
          left: Identifier[20,21] name="b"
          right: Literal[24,25] value=1 raw="1"
        body: BinaryExpression[30,35] operator="+"
          left: Identifier[30,31] name="a"
          right: Identifier[34,35] name="b"
  body[1]: ExpressionStatement[37,49]
    expression: CallExpression[37,48]
      callee: Identifier[37,42] name="async"
      arguments[0]: Literal[43,44] value=1 raw="1"
      arguments[1]: Literal[46,47] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
const f = async (a, b = 1) => a + b;
async(1, 2);
```

## prints {"mode":"minify"}: code

```
const f=async(a,b=1)=>a+b;async(1,2);
```

## prints {"mode":"copy"}: code

```
const f = async (a, b = 1) => a + b; async(1, 2);
```
