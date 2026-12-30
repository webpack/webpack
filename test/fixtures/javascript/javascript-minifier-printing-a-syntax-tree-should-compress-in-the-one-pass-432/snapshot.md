## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,23] ([23,24] )[24,25] )[25,26] {[26,27] case[27,31] name[32,33] ([33,34] )[34,35] :[35,36] name[36,39] name[40,41] =[41,42] num[42,43] ;[43,44] name[44,45] ([45,46] name[46,47] )[47,48] }[48,49] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,50]
      body: SwitchStatement[13,49]
        discriminant: CallExpression[20,25]
          callee: Identifier[20,23] name="foo"
        cases: SwitchCase[27,48]
          test: CallExpression[32,35]
            callee: Identifier[32,33] name="g"
          consequent[0]: VariableDeclaration[36,44] kind="let"
            declarations: VariableDeclarator[40,43]
              id: Identifier[40,41] name="x"
              init: Literal[42,43] value=1 raw="1"
          consequent[1]: ExpressionStatement[44,48]
            expression: CallExpression[44,48]
              callee: Identifier[44,45] name="h"
              arguments: Identifier[46,47] name="x"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (foo()) {
    case g():
      let x = 1;
      h(x);
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(foo()){case g():let x=1;h(x)}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){switch(foo()){case g():let c=1;h(c)}}
```

## prints {"mode":"copy"}: code

```
function f(){switch(foo()){case g():let x=1;h(x)}}
```
