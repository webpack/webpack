## tokenizes: tokens

```
name[0,6] ([6,7] )[7,8] ;[8,9] if[10,12] ([13,14] name[14,18] ([18,19] )[19,20] )[20,21] name[22,26] ([26,27] )[27,28] ;[28,29] else[30,34] name[35,43] ([43,44] )[44,45] ;[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: CallExpression[0,8]
      callee: Identifier[0,6] name="prefix"
  body[1]: IfStatement[10,46]
    test: CallExpression[14,20]
      callee: Identifier[14,18] name="test"
    consequent: ExpressionStatement[22,29]
      expression: CallExpression[22,28]
        callee: Identifier[22,26] name="body"
    alternate: ExpressionStatement[35,46]
      expression: CallExpression[35,45]
        callee: Identifier[35,43] name="fallback"
```

## prints {"mode":"beautify"}: code

```
prefix();
if (test()) body(); else fallback();
```

## prints {"mode":"minify"}: code

```
prefix();if(test())body();else fallback();
```

## prints {"mode":"minify","compress":{"conditionals":false},"mangle":false,"module":false}: code

```
if(prefix(),test())body();else fallback();
```

## prints {"mode":"copy"}: code

```
prefix();
if (test()) body();
else fallback();

```

## prints {"mode":"minify","sourceType":"script","compress":{"conditionals":false,"sequences":false},"mangle":false}: code

```
prefix();if(test())body();else fallback();
```

## prints {"mode":"minify","sourceType":"script","compress":{"conditionals":false,"sequences":true},"mangle":false}: code

```
if(prefix(),test())body();else fallback();
```

## prints {"mode":"minify","sourceType":"module","compress":{"conditionals":false,"sequences":false},"mangle":false}: code

```
prefix();if(test())body();else fallback();
```

## prints {"mode":"minify","sourceType":"module","compress":{"conditionals":false,"sequences":true},"mangle":false}: code

```
if(prefix(),test())body();else fallback();
```

## prints {"mode":"minify","sourceType":"commonjs","compress":{"conditionals":false,"sequences":false},"mangle":false}: code

```
prefix();if(test())body();else fallback();
```

## prints {"mode":"minify","sourceType":"commonjs","compress":{"conditionals":false,"sequences":true},"mangle":false}: code

```
prefix();if(test())body();else fallback();
```

## prints {"mode":"minify","sourceType":"event-handler","compress":{"conditionals":false,"sequences":false},"mangle":false}: code

```
prefix();if(test())body();else fallback()
```

## prints {"mode":"minify","sourceType":"event-handler","compress":{"conditionals":false,"sequences":true},"mangle":false}: code

```
prefix();if(test())body();else fallback()
```
