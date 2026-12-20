## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] function[20,28] ([28,29] )[29,30] {[30,31] }[31,32] ;[32,33] name[33,34] .[34,35] name[35,36] =[36,37] name[37,38] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,39]
      body[0]: VariableDeclaration[14,33] kind="var"
        declarations: VariableDeclarator[18,32]
          id: Identifier[18,19] name="b"
          init: FunctionExpression[20,32]
            body: BlockStatement[30,32]
      body[1]: ExpressionStatement[33,38]
        expression: AssignmentExpression[33,38] operator="="
          left: MemberExpression[33,36]
            object: Identifier[33,34] name="b"
            property: Identifier[35,36] name="x"
          right: Identifier[37,38] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = function () {};
  b.x = a;
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=function(){};b.x=a}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=function(){};b.x=a}
```
