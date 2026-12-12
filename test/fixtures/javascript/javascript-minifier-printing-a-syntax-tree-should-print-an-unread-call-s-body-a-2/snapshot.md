## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] function[19,27] ([27,28] )[28,29] {[29,30] return[30,36] num[37,38] }[38,39] ;[39,40] ++/--[40,42] name[42,43] ([43,44] )[44,45] .[45,46] name[46,47] }[47,48] try[48,51] {[51,52] name[52,53] ([53,54] )[54,55] }[55,56] catch[56,61] ([61,62] name[62,63] )[63,64] {[64,65] name[65,72] .[72,73] name[73,76] ([76,77] name[77,78] .[78,79] name[79,83] )[83,84] }[84,85] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body[0]: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,48]
      body[0]: VariableDeclaration[13,40] kind="var"
        declarations: VariableDeclarator[17,39]
          id: Identifier[17,18] name="t"
          init: FunctionExpression[19,39]
            body: BlockStatement[29,39]
              body: ReturnStatement[30,38]
                argument: Literal[37,38] value=1 raw="1"
      body[1]: ExpressionStatement[40,47]
        expression: UpdateExpression[40,47] prefix operator="++"
          argument: MemberExpression[42,47]
            object: CallExpression[42,45]
              callee: Identifier[42,43] name="t"
            property: Identifier[46,47] name="a"
  body[1]: TryStatement[48,85]
    block: BlockStatement[51,56]
      body: ExpressionStatement[52,55]
        expression: CallExpression[52,55]
          callee: Identifier[52,53] name="f"
    handler: CatchClause[56,85]
      param: Identifier[62,63] name="e"
      body: BlockStatement[64,85]
        body: ExpressionStatement[65,84]
          expression: CallExpression[65,84]
            callee: MemberExpression[65,76]
              object: Identifier[65,72] name="console"
              property: Identifier[73,76] name="log"
            arguments: MemberExpression[77,83]
              object: Identifier[77,78] name="e"
              property: Identifier[79,83] name="name"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var t =
    function() {
      return 1;
    };
  ++t().a;
}
try {
  f();
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
function f(){var t=function(){return 1};++t().a}try{f()}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function f(){++1..a}try{f()}catch(n){console.log(n.name)}
```

## prints {"mode":"copy"}: code

```
function f(){var t=function(){return 1};++t().a}try{f()}catch(e){console.log(e.name)}
```
