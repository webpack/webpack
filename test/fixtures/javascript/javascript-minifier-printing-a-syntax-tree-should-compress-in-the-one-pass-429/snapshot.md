## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,23] )[23,24] {[24,25] case[25,29] num[30,31] :[31,32] name[32,35] ([35,36] )[36,37] ;[37,38] break[38,43] ;[43,44] }[44,45] name[45,46] ([46,47] )[47,48] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,49]
      body[0]: SwitchStatement[13,45]
        discriminant: Identifier[20,23] name="foo"
        cases: SwitchCase[25,44]
          test: Literal[30,31] value=1 raw="1"
          consequent[0]: ExpressionStatement[32,38]
            expression: CallExpression[32,37]
              callee: Identifier[32,35] name="baz"
          consequent[1]: BreakStatement[38,44]
      body[1]: ExpressionStatement[45,48]
        expression: CallExpression[45,48]
          callee: Identifier[45,46] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (foo) {
    case 1:
      baz();
      break;
  }
  h();
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(foo){case 1:baz();break}h()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){foo===1&&baz(),h()}
```

## prints {"mode":"copy"}: code

```
function f(){switch(foo){case 1:baz();break;}h()}
```
