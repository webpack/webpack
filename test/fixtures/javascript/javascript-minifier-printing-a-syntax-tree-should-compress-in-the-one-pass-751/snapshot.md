## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] switch[14,20] ([20,21] name[21,22] )[22,23] {[23,24] case[24,28] name[29,33] :[33,34] return[34,40] name[41,42] ([42,43] )[43,44] ;[44,45] case[45,49] name[50,53] :[53,54] return[54,60] name[61,62] ([62,63] )[63,64] ;[64,65] case[65,69] name[70,73] :[73,74] name[74,75] ([75,76] )[76,77] }[77,78] }[78,79] end=80
```

## parses: tree

```
Program[0,80] sourceType="module"
  body: FunctionDeclaration[0,79]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,79]
      body: SwitchStatement[14,78]
        discriminant: Identifier[21,22] name="x"
        cases[0]: SwitchCase[24,45]
          test: Identifier[29,33] name="zero"
          consequent: ReturnStatement[34,45]
            argument: CallExpression[41,44]
              callee: Identifier[41,42] name="g"
        cases[1]: SwitchCase[45,65]
          test: Identifier[50,53] name="one"
          consequent: ReturnStatement[54,65]
            argument: CallExpression[61,64]
              callee: Identifier[61,62] name="g"
        cases[2]: SwitchCase[65,77]
          test: Identifier[70,73] name="two"
          consequent: ExpressionStatement[74,77]
            expression: CallExpression[74,77]
              callee: Identifier[74,75] name="h"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  switch (x) {
    case zero:
      return g();
    case one:
      return g();
    case two:
      h();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(x){switch(x){case zero:return g();case one:return g();case two:h()}}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
function f(e){switch(e){case zero:case one:return g();case two:h()}}
```

## prints {"mode":"copy"}: code

```
function f(x){switch(x){case zero:return g();case one:return g();case two:h()}}

```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(x){switch(x){case zero:case one:return g();case two:h()}}
```
