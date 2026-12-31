## tokenizes: tokens

```
try[0,3] {[4,5] name[6,8] ([8,9] )[9,10] ;[10,11] }[12,13] catch[14,19] ([20,21] {[21,22] name[23,30] }[31,32] )[32,33] {[34,35] name[36,38] ([38,39] name[39,46] )[46,47] ;[47,48] }[49,50] finally[51,58] {[59,60] name[61,63] ([63,64] num[64,65] )[65,66] ;[66,67] }[68,69] switch[70,76] ([77,78] name[78,79] )[79,80] {[81,82] case[83,87] num[88,89] :[89,90] name[91,93] ([93,94] )[94,95] ;[95,96] }[97,98] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body[0]: TryStatement[0,69]
    block: BlockStatement[4,13]
      body: ExpressionStatement[6,11]
        expression: CallExpression[6,10]
          callee: Identifier[6,8] name="fn"
    handler: CatchClause[14,50]
      param: ObjectPattern[21,32]
        properties: Property[23,30] shorthand kind="init"
          key: Identifier[23,30] name="message"
          value: Identifier[23,30] name="message"
      body: BlockStatement[34,50]
        body: ExpressionStatement[36,48]
          expression: CallExpression[36,47]
            callee: Identifier[36,38] name="fn"
            arguments: Identifier[39,46] name="message"
    finalizer: BlockStatement[59,69]
      body: ExpressionStatement[61,67]
        expression: CallExpression[61,66]
          callee: Identifier[61,63] name="fn"
          arguments: Literal[64,65] value=0 raw="0"
  body[1]: SwitchStatement[70,98]
    discriminant: Identifier[78,79] name="a"
    cases: SwitchCase[83,96]
      test: Literal[88,89] value=1 raw="1"
      consequent: ExpressionStatement[91,96]
        expression: CallExpression[91,95]
          callee: Identifier[91,93] name="fn"
```

## prints {"mode":"beautify"}: code

```
try {
  fn();
} catch ({ message }) {
  fn(message);
} finally {
  fn(0);
}
switch (a) {
  case 1:
    fn();
}
```

## prints {"mode":"minify"}: code

```
try{fn()}catch({message}){fn(message)}finally{fn(0)}switch(a){case 1:fn()}
```

## prints {"mode":"copy"}: code

```
try { fn(); } catch ({ message }) { fn(message); } finally { fn(0); } switch (a) { case 1: fn(); }
```
