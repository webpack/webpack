## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] function[7,15] name[16,19] ([19,20] name[20,21] =[22,23] function[24,32] ([33,34] )[34,35] {[36,37] name[38,39] }[40,41] )[41,42] {[43,44] name[45,48] name[49,50] ;[50,51] }[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: FunctionDeclaration[7,53]
    id: Identifier[16,19] name="foo"
    params: AssignmentPattern[20,41]
      left: Identifier[20,21] name="b"
      right: FunctionExpression[24,41]
        body: BlockStatement[36,41]
          body: ExpressionStatement[38,39]
            expression: Identifier[38,39] name="a"
    body: BlockStatement[43,53]
      body: VariableDeclaration[45,51] kind="let"
        declarations: VariableDeclarator[49,50]
          id: Identifier[49,50] name="a"
```

## prints {"mode":"beautify"}: code

```
let a;
function foo(
  b =
    function() {
      a;
    }
) {
  let a;
}
```

## prints {"mode":"minify"}: code

```
let a;function foo(b=function(){a}){let a}
```

## prints {"mode":"copy"}: code

```
let a; function foo(b = function () { a }) { let a; }
```
