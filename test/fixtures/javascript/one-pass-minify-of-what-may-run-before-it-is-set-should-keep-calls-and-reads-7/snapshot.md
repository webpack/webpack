## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] comment[13,37|15,35|13,15]/* var[37,40] name[41,42] =[42,43] ([43,44] )[44,45] =>[45,47] {[47,48] }[48,49] ;[49,50] function[50,58] name[59,60] ([60,61] )[61,62] {[62,63] name[63,64] ([64,65] )[65,66] }[66,67] name[67,68] ([68,69] )[69,70] }[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: FunctionDeclaration[0,71]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,71]
      body[0]: VariableDeclaration[37,50] kind="var"
        declarations: VariableDeclarator[41,49]
          id: Identifier[41,42] name="s"
          init: ArrowFunctionExpression[43,49]
            body: BlockStatement[47,49]
      body[1]: FunctionDeclaration[50,67]
        id: Identifier[59,60] name="i"
        body: BlockStatement[62,67]
          body: ExpressionStatement[63,66]
            expression: CallExpression[63,66]
              callee: Identifier[63,64] name="s"
      body[2]: ExpressionStatement[67,70]
        expression: CallExpression[67,70]
          callee: Identifier[67,68] name="i"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var s = () => {};
  function i() {
    s();
  }
  i();
}
```

## prints {"mode":"minify"}: code

```
function f(){var s=()=>{};function i(){s()}i()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){}
```

## prints {"mode":"copy"}: code

```
function f(){/*#__NO_SIDE_EFFECTS__*/var s=()=>{};function i(){s()}i()}
```
