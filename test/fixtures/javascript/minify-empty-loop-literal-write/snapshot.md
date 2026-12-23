## tokenizes: tokens

```
!/~[9,10] function[10,18] ([18,19] )[19,20] {[21,22] var[35,38] name[39,40] ;[40,41] while[54,59] ([60,61] name[61,62] =[63,64] num[65,66] )[66,67] ;[67,68] name[81,88] .[88,89] name[89,92] ([92,93] name[93,94] )[94,95] ;[95,96] }[105,106] ([106,107] )[107,108] ;[108,109] end=110
```

## parses: tree

```
Program[0,110] sourceType="module"
  body: ExpressionStatement[9,109]
    expression: UnaryExpression[9,108] prefix operator="!"
      argument: CallExpression[10,108]
        callee: FunctionExpression[10,106]
          body: BlockStatement[21,106]
            body[0]: VariableDeclaration[35,41] kind="var"
              declarations: VariableDeclarator[39,40]
                id: Identifier[39,40] name="a"
            body[1]: WhileStatement[54,68]
              test: AssignmentExpression[61,66] operator="="
                left: Identifier[61,62] name="a"
                right: Literal[65,66] value=2 raw="2"
              body: EmptyStatement[67,68]
            body[2]: ExpressionStatement[81,96]
              expression: CallExpression[81,95]
                callee: MemberExpression[81,92]
                  object: Identifier[81,88] name="console"
                  property: Identifier[89,92] name="log"
                arguments: Identifier[93,94] name="a"
```

## prints {"mode":"beautify"}: code

```
!function () {
  var a;
  while (a = 2) ;
  console.log(a);
}();
```

## prints {"mode":"minify"}: code

```
!function(){var a;while(a=2);console.log(a)}();
```

## prints {"compress":{"defaults":false,"evaluate":true,"reduce_funcs":true,"reduce_vars":true,"sequences":true,"side_effects":true,"unused":true},"mangle":false,"mode":"minify"}: code

```
while(2);console.log(2);
```

## prints {"mode":"copy"}: code

```

        !function() {
            var a;
            while (a = 2);
            console.log(a);
        }();

```
