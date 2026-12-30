## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] switch[14,20] ([20,21] name[21,22] )[22,23] {[23,24] case[24,28] num[29,30] :[30,31] while[31,36] ([36,37] name[37,38] )[38,39] break[39,44] ;[44,45] name[45,46] ([46,47] )[47,48] }[48,49] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,50]
      body: SwitchStatement[14,49]
        discriminant: Identifier[21,22] name="a"
        cases: SwitchCase[24,48]
          test: Literal[29,30] value=1 raw="1"
          consequent[0]: WhileStatement[31,45]
            test: Identifier[37,38] name="a"
            body: BreakStatement[39,45]
          consequent[1]: ExpressionStatement[45,48]
            expression: CallExpression[45,48]
              callee: Identifier[45,46] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  switch (a) {
    case 1:
      while (a) break;
      g();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(a){switch(a){case 1:while(a)break;g()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){a===1&&g()}
```

## prints {"mode":"copy"}: code

```
function f(a){switch(a){case 1:while(a)break;g()}}
```
