## tokenizes: tokens

```
const[0,5] name[6,8] =[8,9] name[9,10] =>[10,12] name[12,13] ;[13,14] name[14,21] .[21,22] name[22,25] ([25,26] new[26,29] ([29,30] name[30,32] ([32,33] function[33,41] name[42,43] ([43,44] )[44,45] {[45,46] this[46,50] .[50,51] name[51,52] =[52,53] num[53,54] }[54,55] )[55,56] )[56,57] ([57,58] )[58,59] .[59,60] name[60,61] )[61,62] ;[62,63] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[9,13] expression
        params: Identifier[9,10] name="x"
        body: Identifier[12,13] name="x"
  body[1]: ExpressionStatement[14,63]
    expression: CallExpression[14,62]
      callee: MemberExpression[14,25]
        object: Identifier[14,21] name="console"
        property: Identifier[22,25] name="log"
      arguments: MemberExpression[26,61]
        object: NewExpression[26,59]
          callee: CallExpression[30,56]
            callee: Identifier[30,32] name="id"
            arguments: FunctionExpression[33,55]
              id: Identifier[42,43] name="C"
              body: BlockStatement[45,55]
                body: ExpressionStatement[46,54]
                  expression: AssignmentExpression[46,54] operator="="
                    left: MemberExpression[46,52]
                      object: ThisExpression[46,50]
                      property: Identifier[51,52] name="x"
                    right: Literal[53,54] value=2 raw="2"
        property: Identifier[60,61] name="x"
```

## prints {"mode":"beautify"}: code

```
const id = x => x;
console.log(
  (
    new (
      id(
        function C() {
          this.x = 2;
        }
      )
    )
  ).x
);
```

## prints {"mode":"minify"}: code

```
const id=x=>x;console.log((new(id(function C(){this.x=2}))).x);
```

## prints {"compress":{"toplevel":true},"mangle":false,"module":false,"ecma":2020,"mode":"minify","format":{"wrapIife":true,"ecma":2020}}: code

```
console.log((new(function(){this.x=2})).x);
```

## prints {"mode":"copy"}: code

```
const id=x=>x;console.log(new(id(function C(){this.x=2}))().x);

```
