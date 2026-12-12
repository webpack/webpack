## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] for[15,18] ([19,20] var[20,23] name[24,25] =[26,27] name[28,29] ([29,30] )[30,31] ,[31,32] name[33,34] =[35,36] num[37,38] ;[38,39] num[40,41] ;[41,42] name[43,44] ++/--[44,46] )[46,47] name[48,49] ([49,50] name[50,51] )[51,52] ;[52,53] for[54,57] ([58,59] name[59,62] name[63,64] =[65,66] name[67,68] ([68,69] )[69,70] ;[70,71] num[72,73] ;[73,74] )[74,75] ;[75,76] return[77,83] name[84,85] }[86,87] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body: FunctionDeclaration[0,87]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,87]
      body[0]: ForStatement[15,53]
        init: VariableDeclaration[20,38] kind="var"
          declarations[0]: VariableDeclarator[24,31]
            id: Identifier[24,25] name="i"
            init: CallExpression[28,31]
              callee: Identifier[28,29] name="g"
          declarations[1]: VariableDeclarator[33,38]
            id: Identifier[33,34] name="j"
            init: Literal[37,38] value=1 raw="1"
        test: Literal[40,41] value=0 raw="0"
        update: UpdateExpression[43,46] operator="++"
          argument: Identifier[43,44] name="i"
        body: ExpressionStatement[48,53]
          expression: CallExpression[48,52]
            callee: Identifier[48,49] name="h"
            arguments: Identifier[50,51] name="i"
      body[1]: ForStatement[54,76]
        init: VariableDeclaration[59,70] kind="let"
          declarations: VariableDeclarator[63,70]
            id: Identifier[63,64] name="k"
            init: CallExpression[67,70]
              callee: Identifier[67,68] name="g"
        test: Literal[72,73] value=0 raw="0"
        body: EmptyStatement[75,76]
      body[2]: ReturnStatement[77,85]
        argument: Identifier[84,85] name="j"
```

## prints {"mode":"beautify"}: code

```
function f() {
  for (var i = g(), j = 1; 0; i++) h(i);
  for (let k = g(); 0;) ;
  return j;
}
```

## prints {"mode":"minify"}: code

```
function f(){for(var i=g(),j=1;0;i++)h(i);for(let k=g();0;);return j}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){g();var j=1;for(let k=g();0;);return j}
```

## prints {"mode":"copy"}: code

```
function f() { for (var i = g(), j = 1; 0; i++) h(i); for (let k = g(); 0;); return j }

```
