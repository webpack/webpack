## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,21] )[21,22] {[22,23] case[23,27] num[28,29] :[29,30] if[30,32] ([32,33] name[33,34] )[34,35] name[35,36] ([36,37] )[37,38] ;[38,39] else[39,43] name[44,45] ([45,46] )[46,47] }[47,48] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,49]
      body: SwitchStatement[13,48]
        discriminant: Identifier[20,21] name="d"
        cases: SwitchCase[23,47]
          test: Literal[28,29] value=1 raw="1"
          consequent: IfStatement[30,47]
            test: Identifier[33,34] name="a"
            consequent: ExpressionStatement[35,39]
              expression: CallExpression[35,38]
                callee: Identifier[35,36] name="b"
            alternate: ExpressionStatement[44,47]
              expression: CallExpression[44,47]
                callee: Identifier[44,45] name="c"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (d) {
    case 1:
      if (a) b(); else c();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(d){case 1:if(a)b();else c()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){if(d===1)a?b():c()}
```

## prints {"mode":"copy"}: code

```
function f(){switch(d){case 1:if(a)b();else c()}}
```
