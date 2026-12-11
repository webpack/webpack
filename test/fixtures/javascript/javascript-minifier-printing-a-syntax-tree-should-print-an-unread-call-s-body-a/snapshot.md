## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] function[19,27] ([27,28] )[28,29] {[29,30] return[30,36] {[37,38] name[38,39] :[39,40] num[40,41] }[41,42] }[42,43] ;[43,44] name[44,45] ([45,46] )[46,47] .[47,48] name[48,49] ++/--[49,51] }[51,52] name[52,53] ([53,54] )[54,55] ;[55,56] name[56,63] .[63,64] name[64,67] ([67,68] num[68,69] )[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,52]
      body[0]: VariableDeclaration[13,44] kind="var"
        declarations: VariableDeclarator[17,43]
          id: Identifier[17,18] name="t"
          init: FunctionExpression[19,43]
            body: BlockStatement[29,43]
              body: ReturnStatement[30,42]
                argument: ObjectExpression[37,42]
                  properties: Property[38,41] kind="init"
                    key: Identifier[38,39] name="a"
                    value: Literal[40,41] value=1 raw="1"
      body[1]: ExpressionStatement[44,51]
        expression: UpdateExpression[44,51] operator="++"
          argument: MemberExpression[44,49]
            object: CallExpression[44,47]
              callee: Identifier[44,45] name="t"
            property: Identifier[48,49] name="a"
  body[1]: ExpressionStatement[52,56]
    expression: CallExpression[52,55]
      callee: Identifier[52,53] name="f"
  body[2]: ExpressionStatement[56,70]
    expression: CallExpression[56,70]
      callee: MemberExpression[56,67]
        object: Identifier[56,63] name="console"
        property: Identifier[64,67] name="log"
      arguments: Literal[68,69] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var t =
    function() {
      return { a: 1 };
    };
  t().a++;
}
f();
console.log(1);
```

## prints {"mode":"minify"}: code

```
function f(){var t=function(){return{a:1}};t().a++}f();console.log(1);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function f(){({a:1}).a++}f(),console.log(1);
```

## prints {"mode":"copy"}: code

```
function f(){var t=function(){return {a:1}};t().a++}f();console.log(1)
```
