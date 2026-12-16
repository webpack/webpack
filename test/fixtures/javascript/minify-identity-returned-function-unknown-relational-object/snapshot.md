## tokenizes: tokens

```
const[0,5] name[6,8] =[8,9] name[9,10] =>[10,12] name[12,13] ;[13,14] name[14,21] .[21,22] name[22,25] ([25,26] name[26,28] ([28,29] function[29,37] name[38,40] ([40,41] name[41,42] )[42,43] {[43,44] return[44,50] !/~[51,52] ([52,53] name[53,54] </>/<=/>=[54,55] num[55,56] )[56,57] }[57,58] )[58,59] ([59,60] name[60,65] )[65,66] )[66,67] ;[67,68] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[9,13] expression
        params: Identifier[9,10] name="x"
        body: Identifier[12,13] name="x"
  body[1]: ExpressionStatement[14,68]
    expression: CallExpression[14,67]
      callee: MemberExpression[14,25]
        object: Identifier[14,21] name="console"
        property: Identifier[22,25] name="log"
      arguments: CallExpression[26,66]
        callee: CallExpression[26,59]
          callee: Identifier[26,28] name="id"
          arguments: FunctionExpression[29,58]
            id: Identifier[38,40] name="fn"
            params: Identifier[41,42] name="x"
            body: BlockStatement[43,58]
              body: ReturnStatement[44,57]
                argument: UnaryExpression[51,57] prefix operator="!"
                  argument: BinaryExpression[53,56] operator="<"
                    left: Identifier[53,54] name="x"
                    right: Literal[55,56] value=1 raw="1"
        arguments: Identifier[60,65] name="probe"
```

## prints {"mode":"beautify"}: code

```
const id = x => x;
console.log(
  id(
    function fn(x) {
      return !(x < 1);
    }
  )(probe)
);
```

## prints {"mode":"minify"}: code

```
const id=x=>x;console.log(id(function fn(x){return!(x<1)})(probe));
```

## prints {"compress":{"defaults":false,"evaluate":true,"inline":true,"reduce_vars":true,"side_effects":true,"unused":true,"toplevel":true},"mangle":false,"module":false,"mode":"minify","ecma":2020}: code

```
console.log(function(x){return!(x<1)}(probe));
```

## prints {"mode":"copy"}: code

```
const id=x=>x;console.log(id(function fn(x){return !(x<1)})(probe));

```
