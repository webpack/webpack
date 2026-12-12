## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] function[13,21] name[22,23] ([23,24] )[24,25] {[25,26] return[26,32] name[33,41] }[41,42] name[42,43] ([43,44] )[44,45] ;[45,46] var[46,49] name[50,58] =[58,59] string[59,66|60,65]="hello" ;[66,67] name[67,68] ([68,69] name[69,77] )[77,78] }[78,79] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body: FunctionDeclaration[0,79]
    id: Identifier[9,10] name="m"
    body: BlockStatement[12,79]
      body[0]: FunctionDeclaration[13,42]
        id: Identifier[22,23] name="g"
        body: BlockStatement[25,42]
          body: ReturnStatement[26,41]
            argument: Identifier[33,41] name="greeting"
      body[1]: ExpressionStatement[42,46]
        expression: CallExpression[42,45]
          callee: Identifier[42,43] name="f"
      body[2]: VariableDeclaration[46,67] kind="var"
        declarations: VariableDeclarator[50,66]
          id: Identifier[50,58] name="greeting"
          init: Literal[59,66] value="hello" raw="\"hello\""
      body[3]: ExpressionStatement[67,78]
        expression: CallExpression[67,78]
          callee: Identifier[67,68] name="g"
          arguments: Identifier[69,77] name="greeting"
```

## prints {"mode":"beautify"}: code

```
function m() {
  function g() {
    return greeting;
  }
  f();
  var greeting = "hello";
  g(greeting);
}
```

## prints {"mode":"minify"}: code

```
function m(){function g(){return greeting}f();var greeting="hello";g(greeting)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function m(){f()}
```

## prints {"mode":"copy"}: code

```
function m(){function g(){return greeting}f();var greeting="hello";g(greeting)}
```
