## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] :[14,15] for[15,18] ([18,19] ;[19,20] ;[20,21] )[21,22] {[22,23] switch[23,29] ([29,30] name[30,31] )[31,32] {[32,33] case[33,37] num[38,39] :[39,40] break[40,45] name[46,47] }[47,48] name[48,49] ([49,50] )[50,51] }[51,52] }[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: FunctionDeclaration[0,53]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,53]
      body: LabeledStatement[13,52]
        label: Identifier[13,14] name="a"
        body: ForStatement[15,52]
          body: BlockStatement[22,52]
            body[0]: SwitchStatement[23,48]
              discriminant: Identifier[30,31] name="d"
              cases: SwitchCase[33,47]
                test: Literal[38,39] value=1 raw="1"
                consequent: BreakStatement[40,47]
                  label: Identifier[46,47] name="a"
            body[1]: ExpressionStatement[48,51]
              expression: CallExpression[48,51]
                callee: Identifier[48,49] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  a: for (;;) {
    switch (d) {
      case 1:
      break a;
    }
    g();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){a:for(;;){switch(d){case 1:break a}g()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){a:for(;;){if(d===1)break a;g()}}
```

## prints {"mode":"copy"}: code

```
function f(){a:for(;;){switch(d){case 1:break a}g()}}
```
