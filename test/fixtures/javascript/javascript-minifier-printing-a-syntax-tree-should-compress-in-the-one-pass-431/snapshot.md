## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,23] )[23,24] {[24,25] case[25,29] num[30,31] :[31,32] if[32,34] ([34,35] name[35,36] )[36,37] break[37,42] ;[42,43] name[43,46] ([46,47] )[47,48] }[48,49] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,50]
      body: SwitchStatement[13,49]
        discriminant: Identifier[20,23] name="foo"
        cases: SwitchCase[25,48]
          test: Literal[30,31] value=1 raw="1"
          consequent[0]: IfStatement[32,43]
            test: Identifier[35,36] name="a"
            consequent: BreakStatement[37,43]
          consequent[1]: ExpressionStatement[43,48]
            expression: CallExpression[43,48]
              callee: Identifier[43,46] name="baz"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (foo) {
    case 1:
      if (a) break;
      baz();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(foo){case 1:if(a)break;baz()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){switch(foo){case 1:if(a)break;baz()}}
```

## prints {"mode":"copy"}: code

```
function f(){switch(foo){case 1:if(a)break;baz()}}
```
