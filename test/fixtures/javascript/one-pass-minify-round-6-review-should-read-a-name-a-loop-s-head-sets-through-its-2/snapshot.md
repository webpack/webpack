## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] const[13,18] name[19,20] =[20,21] name[21,22] ,[22,23] name[23,24] =[24,25] name[25,26] ;[26,27] return[27,33] name[34,35] }[35,36] try[36,39] {[39,40] name[40,41] ([41,42] )[42,43] }[43,44] catch[44,49] ([49,50] name[50,51] )[51,52] {[52,53] name[53,60] .[60,61] name[61,64] ([64,65] name[65,66] .[66,67] name[67,71] )[71,72] }[72,73] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body[0]: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="c"
    body: BlockStatement[12,36]
      body[0]: VariableDeclaration[13,27] kind="const"
        declarations[0]: VariableDeclarator[19,22]
          id: Identifier[19,20] name="a"
          init: Identifier[21,22] name="b"
        declarations[1]: VariableDeclarator[23,26]
          id: Identifier[23,24] name="b"
          init: Identifier[25,26] name="a"
      body[1]: ReturnStatement[27,35]
        argument: Identifier[34,35] name="a"
  body[1]: TryStatement[36,73]
    block: BlockStatement[39,44]
      body: ExpressionStatement[40,43]
        expression: CallExpression[40,43]
          callee: Identifier[40,41] name="c"
    handler: CatchClause[44,73]
      param: Identifier[50,51] name="e"
      body: BlockStatement[52,73]
        body: ExpressionStatement[53,72]
          expression: CallExpression[53,72]
            callee: MemberExpression[53,64]
              object: Identifier[53,60] name="console"
              property: Identifier[61,64] name="log"
            arguments: MemberExpression[65,71]
              object: Identifier[65,66] name="e"
              property: Identifier[67,71] name="name"
```

## prints {"mode":"beautify"}: code

```
function c() {
  const a = b, b = a;
  return a;
}
try {
  c();
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
function c(){const a=b,b=a;return a}try{c()}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
function c(){const a=b,b=a;return a}try{c()}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function c(){let a=b,b=a;return a}try{c()}catch(e){console.log(e.name)}
```
