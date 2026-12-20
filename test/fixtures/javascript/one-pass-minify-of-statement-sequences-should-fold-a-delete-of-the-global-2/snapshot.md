## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,20] )[20,21] {[21,22] return[22,28] delete[29,35] name[36,45] }[45,46] name[46,53] .[53,54] name[54,57] ([57,58] name[58,59] ([59,60] )[60,61] )[61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="script"
  body[0]: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="f"
    params: Identifier[11,20] name="undefined"
    body: BlockStatement[21,46]
      body: ReturnStatement[22,45]
        argument: UnaryExpression[29,45] prefix operator="delete"
          argument: Identifier[36,45] name="undefined"
  body[1]: ExpressionStatement[46,62]
    expression: CallExpression[46,62]
      callee: MemberExpression[46,57]
        object: Identifier[46,53] name="console"
        property: Identifier[54,57] name="log"
      arguments: CallExpression[58,61]
        callee: Identifier[58,59] name="f"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (1:29)
```

## prints {"mode":"minify","compress":{}}: code

```
function f(e){return!1}console.log(f());
```
