## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,21] )[21,22] {[22,23] case[23,27] num[28,29] :[29,30] for[30,33] ([33,34] name[34,35] in[36,38] name[39,40] )[40,41] break[41,46] ;[46,47] name[47,48] ([48,49] )[49,50] }[50,51] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,52]
      body: SwitchStatement[13,51]
        discriminant: Identifier[20,21] name="d"
        cases: SwitchCase[23,50]
          test: Literal[28,29] value=1 raw="1"
          consequent[0]: ForInStatement[30,47]
            left: Identifier[34,35] name="k"
            right: Identifier[39,40] name="o"
            body: BreakStatement[41,47]
          consequent[1]: ExpressionStatement[47,50]
            expression: CallExpression[47,50]
              callee: Identifier[47,48] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (d) {
    case 1:
      for (k in o) break;
      g();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(d){case 1:for(k in o)break;g()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){if(d===1){for(k in o)break;g()}}
```

## prints {"mode":"copy"}: code

```
function f(){switch(d){case 1:for(k in o)break;g()}}
```
