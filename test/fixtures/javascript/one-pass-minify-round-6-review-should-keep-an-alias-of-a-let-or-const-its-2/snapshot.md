## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] name[19,20] ;[20,21] var[21,24] name[25,26] =[26,27] function[27,35] ([35,36] )[36,37] {[37,38] return[38,44] name[45,46] }[46,47] ;[47,48] const[48,53] name[54,55] =[55,56] num[56,57] ;[57,58] return[58,64] name[65,66] }[66,67] try[67,70] {[70,71] name[71,72] ([72,73] )[73,74] }[74,75] catch[75,80] ([80,81] name[81,82] )[82,83] {[83,84] name[84,91] .[91,92] name[92,95] ([95,96] name[96,97] .[97,98] name[98,102] )[102,103] }[103,104] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body[0]: FunctionDeclaration[0,67]
    id: Identifier[9,10] name="a"
    body: BlockStatement[12,67]
      body[0]: VariableDeclaration[13,21] kind="var"
        declarations: VariableDeclarator[17,20]
          id: Identifier[17,18] name="x"
          init: Identifier[19,20] name="y"
      body[1]: VariableDeclaration[21,48] kind="var"
        declarations: VariableDeclarator[25,47]
          id: Identifier[25,26] name="g"
          init: FunctionExpression[27,47]
            body: BlockStatement[37,47]
              body: ReturnStatement[38,46]
                argument: Identifier[45,46] name="x"
      body[2]: VariableDeclaration[48,58] kind="const"
        declarations: VariableDeclarator[54,57]
          id: Identifier[54,55] name="y"
          init: Literal[56,57] value=1 raw="1"
      body[3]: ReturnStatement[58,66]
        argument: Identifier[65,66] name="g"
  body[1]: TryStatement[67,104]
    block: BlockStatement[70,75]
      body: ExpressionStatement[71,74]
        expression: CallExpression[71,74]
          callee: Identifier[71,72] name="a"
    handler: CatchClause[75,104]
      param: Identifier[81,82] name="e"
      body: BlockStatement[83,104]
        body: ExpressionStatement[84,103]
          expression: CallExpression[84,103]
            callee: MemberExpression[84,95]
              object: Identifier[84,91] name="console"
              property: Identifier[92,95] name="log"
            arguments: MemberExpression[96,102]
              object: Identifier[96,97] name="e"
              property: Identifier[98,102] name="name"
```

## prints {"mode":"beautify"}: code

```
function a() {
  var x = y;
  var g = function () {
    return x;
  };
  const y = 1;
  return g;
}
try {
  a();
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
function a(){var x=y;var g=function(){return x};const y=1;return g}try{a()}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
function a(){var x=y;var g=function(){return x};const y=1;return g}try{a()}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function a(){var x=y;let y=1;return function(){return x}}try{a()}catch(e){console.log(e.name)}
```
