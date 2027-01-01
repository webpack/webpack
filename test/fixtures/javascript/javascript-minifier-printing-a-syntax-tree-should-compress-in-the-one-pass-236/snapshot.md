## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,19] )[19,20] {[20,21] name[21,25] ([25,26] string[26,28|27,27]="" )[28,29] ;[29,30] return[30,36] [[36,37] num[37,42]=null ,[42,43] +/-[43,44] num[44,49]=null ,[49,50] num[50,55]=null .[55,56] name[56,57] ,[57,58] num[58,59] *[59,60] num[60,65]=null ][65,66] }[66,67] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body: FunctionDeclaration[0,67]
    id: Identifier[9,10] name="f"
    params: Identifier[11,19] name="Infinity"
    body: BlockStatement[20,67]
      body[0]: ExpressionStatement[21,30]
        expression: CallExpression[21,29]
          callee: Identifier[21,25] name="eval"
          arguments: Literal[26,28] raw="\"\""
      body[1]: ReturnStatement[30,66]
        argument: ArrayExpression[36,66]
          elements[0]: Literal[37,42] value=null raw="1e500"
          elements[1]: UnaryExpression[43,49] prefix operator="-"
            argument: Literal[44,49] value=null raw="1e500"
          elements[2]: MemberExpression[50,57]
            object: Literal[50,55] value=null raw="1e500"
            property: Identifier[56,57] name="x"
          elements[3]: BinaryExpression[58,65] operator="*"
            left: Literal[58,59] value=2 raw="2"
            right: Literal[60,65] value=null raw="1e500"
```

## prints {"mode":"beautify"}: code

```
function f(Infinity) {
  eval("");
  return [1 / 0, -1 / 0, (1 / 0).x, 2 * (1 / 0)];
}
```

## prints {"mode":"minify"}: code

```
function f(Infinity){eval("");return[1/0,-1/0,(1/0).x,2*(1/0)]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(Infinity){return eval(""),[1/0,-1/0,(1/0).x,1/0]}
```

## prints {"mode":"copy"}: code

```
function f(Infinity){eval("");return[1e500,-1e500,1e500.x,2*1e500]}
```
