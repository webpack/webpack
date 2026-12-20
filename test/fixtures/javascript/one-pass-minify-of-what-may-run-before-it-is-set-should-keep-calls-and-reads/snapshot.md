## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] comment[13,37|15,35|13,15]/* var[37,40] name[41,42] =[42,43] function[43,51] ([51,52] )[52,53] {[53,54] }[54,55] ;[55,56] name[56,60] ([60,61] string[61,66|62,65]="s=g" )[66,67] ;[67,68] name[68,69] ([69,70] )[70,71] }[71,72] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body: FunctionDeclaration[0,72]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,72]
      body[0]: VariableDeclaration[37,56] kind="var"
        declarations: VariableDeclarator[41,55]
          id: Identifier[41,42] name="s"
          init: FunctionExpression[43,55]
            body: BlockStatement[53,55]
      body[1]: ExpressionStatement[56,68]
        expression: CallExpression[56,67]
          callee: Identifier[56,60] name="eval"
          arguments: Literal[61,66] value="s=g" raw="\"s=g\""
      body[2]: ExpressionStatement[68,71]
        expression: CallExpression[68,71]
          callee: Identifier[68,69] name="s"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var s = function () {};
  eval("s=g");
  s();
}
```

## prints {"mode":"minify"}: code

```
function f(){var s=function(){};eval("s=g");s()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){var s=function(){};eval("s=g"),s()}
```

## prints {"mode":"copy"}: code

```
function f(){/*#__NO_SIDE_EFFECTS__*/var s=function(){};eval("s=g");s()}
```
