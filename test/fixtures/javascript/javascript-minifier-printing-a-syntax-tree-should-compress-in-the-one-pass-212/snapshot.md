## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] name[15,23] +/-[23,24] string[24,27|25,26]="!" )[27,28] ;[28,29] var[29,32] name[33,41] =[41,42] string[42,49|43,48]="hello" }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="m"
    body: BlockStatement[12,50]
      body[0]: ExpressionStatement[13,29]
        expression: CallExpression[13,28]
          callee: Identifier[13,14] name="g"
          arguments: BinaryExpression[15,27] operator="+"
            left: Identifier[15,23] name="greeting"
            right: Literal[24,27] value="!" raw="\"!\""
      body[1]: VariableDeclaration[29,49] kind="var"
        declarations: VariableDeclarator[33,49]
          id: Identifier[33,41] name="greeting"
          init: Literal[42,49] value="hello" raw="\"hello\""
```

## prints {"mode":"beautify"}: code

```
function m() {
  g(greeting + "!");
  var greeting = "hello";
}
```

## prints {"mode":"minify"}: code

```
function m(){g(greeting+"!");var greeting="hello"}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function m(){g(e+"!");var e="hello"}
```

## prints {"mode":"copy"}: code

```
function m(){g(greeting+"!");var greeting="hello"}
```
