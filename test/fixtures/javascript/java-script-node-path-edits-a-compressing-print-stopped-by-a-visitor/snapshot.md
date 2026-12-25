## tokenizes: tokens

```
name[0,8] ([8,9] )[9,10] ;[10,11] if[12,14] ([15,16] name[16,20] )[20,21] {[22,23] name[25,30] ([30,31] )[31,32] ;[32,33] }[34,35] name[36,41] ([41,42] num[42,43] +/-[44,45] num[46,47] )[47,48] ;[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: CallExpression[0,10]
      callee: Identifier[0,8] name="replaced"
  body[1]: IfStatement[12,35]
    test: Identifier[16,20] name="test"
    consequent: BlockStatement[22,35]
      body: ExpressionStatement[25,33]
        expression: CallExpression[25,32]
          callee: Identifier[25,30] name="stops"
  body[2]: ExpressionStatement[36,49]
    expression: CallExpression[36,48]
      callee: Identifier[36,41] name="later"
      arguments: BinaryExpression[42,47] operator="+"
        left: Literal[42,43] value=1 raw="1"
        right: Literal[46,47] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
replaced();
if (test) {
  stops();
}
later(1 + 2);
```

## prints {"mode":"minify"}: code

```
replaced();if(test){stops()}later(1+2);
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{},"visit":{"types":["ExpressionStatement"],"at":[{"type":"ExpressionStatement","source":"replaced","do":"replaceWith","args":["added();"]},{"type":"ExpressionStatement","source":"stops","do":"stop"},{"type":"ExpressionStatement","source":"later","do":"remove"}]}}: code

```
added(),test&&stops(),later(3);
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{},"visit":{"types":["ExpressionStatement"],"at":[{"type":"ExpressionStatement","source":"replaced","do":"replaceWith","args":["added();"]},{"type":"ExpressionStatement","source":"stops","do":"stop"},{"type":"ExpressionStatement","source":"later","do":"remove"}]}}: visits

```
ExpressionStatement[0,11] !replaceWith
ExpressionStatement[0,0]
/ExpressionStatement
ExpressionStatement[25,33] !stop
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{},"visit":{"types":["ExpressionStatement"],"at":[{"type":"ExpressionStatement","source":"stops","do":"stop"},{"type":"ExpressionStatement","source":"later","do":"remove"}]}}: code

```
replaced(),test&&stops(),later(3);
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{},"visit":{"types":["ExpressionStatement"],"at":[{"type":"ExpressionStatement","source":"stops","do":"stop"},{"type":"ExpressionStatement","source":"later","do":"remove"}]}}: visits

```
ExpressionStatement[0,11]
/ExpressionStatement
ExpressionStatement[25,33] !stop
```

## prints {"mode":"copy"}: code

```
replaced();
if (test) {
	stops();
}
later(1 + 2);

```
