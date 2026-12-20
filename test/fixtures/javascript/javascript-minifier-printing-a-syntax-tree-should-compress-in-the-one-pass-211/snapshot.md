## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] var[17,20] name[21,29] =[29,30] string[30,37|31,36]="hello" ;[37,38] name[38,39] ([39,40] name[40,48] +/-[48,49] string[49,52|50,51]="!" )[52,53] }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: FunctionDeclaration[0,54]
    id: Identifier[9,10] name="m"
    body: BlockStatement[12,54]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="f"
      body[1]: VariableDeclaration[17,38] kind="var"
        declarations: VariableDeclarator[21,37]
          id: Identifier[21,29] name="greeting"
          init: Literal[30,37] value="hello" raw="\"hello\""
      body[2]: ExpressionStatement[38,53]
        expression: CallExpression[38,53]
          callee: Identifier[38,39] name="g"
          arguments: BinaryExpression[40,52] operator="+"
            left: Identifier[40,48] name="greeting"
            right: Literal[49,52] value="!" raw="\"!\""
```

## prints {"mode":"beautify"}: code

```
function m() {
  f();
  var greeting = "hello";
  g(greeting + "!");
}
```

## prints {"mode":"minify"}: code

```
function m(){f();var greeting="hello";g(greeting+"!")}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function m(){f(),g("hello!")}
```

## prints {"mode":"copy"}: code

```
function m(){f();var greeting="hello";g(greeting+"!")}
```
