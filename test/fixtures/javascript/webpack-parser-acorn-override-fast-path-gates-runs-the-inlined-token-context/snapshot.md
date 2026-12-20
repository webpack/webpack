## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] ([7,8] name[8,9] )[9,10] ;[10,11] while[12,17] ([18,19] name[19,20] )[20,21] {[22,23] name[24,25] }[26,27] ([28,29] function[29,37] ([38,39] )[39,40] {[41,42] }[42,43] )[43,44] ([44,45] )[45,46] ;[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body[0]: IfStatement[0,11]
    test: Identifier[4,5] name="a"
    consequent: ExpressionStatement[7,11]
      expression: Identifier[8,9] name="b"
  body[1]: WhileStatement[12,27]
    test: Identifier[19,20] name="c"
    body: BlockStatement[22,27]
      body: ExpressionStatement[24,25]
        expression: Identifier[24,25] name="d"
  body[2]: ExpressionStatement[28,47]
    expression: CallExpression[28,46]
      callee: FunctionExpression[29,43]
        body: BlockStatement[41,43]
```

## prints {"mode":"beautify"}: code

```
if (a) b;
while (c) {
  d;
}
(function () {})();
```

## prints {"mode":"minify"}: code

```
if(a)b;while(c){d}(function(){})();
```

## prints {"mode":"copy"}: code

```
if (a) (b); while (c) { d } (function () {})();
```
