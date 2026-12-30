## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,21] )[21,22] {[22,23] case[23,27] num[28,29] :[29,30] function[30,38] name[39,40] ([40,41] )[41,42] {[42,43] }[43,44] name[44,45] ([45,46] )[46,47] }[47,48] }[48,49] end=49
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
          consequent[0]: FunctionDeclaration[30,44]
            id: Identifier[39,40] name="q"
            body: BlockStatement[42,44]
          consequent[1]: ExpressionStatement[44,47]
            expression: CallExpression[44,47]
              callee: Identifier[44,45] name="q"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (d) {
    case 1:
      function q() {}
      q();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(d){case 1:function q(){}q()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){switch(d){case 1:function c(){}c()}}
```

## prints {"mode":"copy"}: code

```
function f(){switch(d){case 1:function q(){}q()}}
```
