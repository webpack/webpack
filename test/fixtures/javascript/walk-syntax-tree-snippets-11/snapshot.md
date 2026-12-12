## tokenizes: tokens

```
name[0,5] :[5,6] for[7,10] ([11,12] const[12,17] name[18,19] in[20,22] name[23,24] )[24,25] {[26,27] if[28,30] ([31,32] name[32,33] )[33,34] continue[35,43] name[44,49] ;[49,50] }[51,52] for[53,56] ([57,58] ;[58,59] ;[59,60] )[60,61] break[62,67] ;[67,68] do[69,71] name[72,74] ([74,75] )[75,76] ;[76,77] while[78,83] ([84,85] num[85,86] )[86,87] ;[87,88] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body[0]: LabeledStatement[0,52]
    label: Identifier[0,5] name="label"
    body: ForInStatement[7,52]
      left: VariableDeclaration[12,19] kind="const"
        declarations: VariableDeclarator[18,19]
          id: Identifier[18,19] name="k"
      right: Identifier[23,24] name="a"
      body: BlockStatement[26,52]
        body: IfStatement[28,50]
          test: Identifier[32,33] name="k"
          consequent: ContinueStatement[35,50]
            label: Identifier[44,49] name="label"
  body[1]: ForStatement[53,68]
    body: BreakStatement[62,68]
  body[2]: DoWhileStatement[69,88]
    body: ExpressionStatement[72,77]
      expression: CallExpression[72,76]
        callee: Identifier[72,74] name="fn"
    test: Literal[85,86] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
label: for (const k in a) {
  if (k) continue label;
}
for (;;) break;
do {
  fn();
} while (0);
```

## prints {"mode":"minify"}: code

```
label:for(const k in a){if(k)continue label}for(;;)break;do{fn()}while(0);
```

## prints {"mode":"copy"}: code

```
label: for (const k in a) { if (k) continue label; } for (;;) break; do fn(); while (0);
```
