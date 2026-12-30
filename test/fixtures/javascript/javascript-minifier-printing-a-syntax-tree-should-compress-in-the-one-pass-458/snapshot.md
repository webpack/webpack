## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,21] ([21,22] )[22,23] )[23,24] {[24,25] case[25,29] num[30,31] :[31,32] debugger[32,40] ;[40,41] name[41,42] ([42,43] )[43,44] ;[44,45] default[45,52] :[52,53] }[53,54] }[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: FunctionDeclaration[0,55]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,55]
      body: SwitchStatement[13,54]
        discriminant: CallExpression[20,23]
          callee: Identifier[20,21] name="g"
        cases[0]: SwitchCase[25,45]
          test: Literal[30,31] value=2 raw="2"
          consequent[0]: DebuggerStatement[32,41]
          consequent[1]: ExpressionStatement[41,45]
            expression: CallExpression[41,44]
              callee: Identifier[41,42] name="h"
        cases[1]: SwitchCase[45,53]
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (g()) {
    case 2:
      debugger;
      h();
    default:
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(g()){case 2:debugger;h();default:}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g()===2&&h()}
```

## prints {"mode":"copy"}: code

```
function f(){switch(g()){case 2:debugger;h();default:}}
```
