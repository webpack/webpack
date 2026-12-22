## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] )[3,4] ;[4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: CallExpression[0,4]
      callee: Identifier[0,1] name="f"
      arguments: Identifier[2,3] name="a"
```

## prints {"mode":"beautify"}: code

```
f(a);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"insert","args":["after","...b, c"]}]}}: code

```
f(a,...b,c);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"insert","args":["after","...b, c"]}]}}: visits

```
Identifier[0,1]
Identifier[2,3] !insert
Identifier[3,3]
Identifier[3,3]
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"remove"}]}}: code

```
f();
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"remove"}]}}: visits

```
Identifier[0,1] !remove: javascript syntax: a CallExpression's callee cannot be empty
Identifier[2,3] !remove
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["CallExpression"],"exit":false,"at":[{"type":"CallExpression","on":"exit","do":"insert","args":[{"Field":"arguments"},"z"]}]}}: code

```
f(a,z);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["CallExpression"],"exit":false,"at":[{"type":"CallExpression","on":"exit","do":"insert","args":[{"Field":"arguments"},"z"]}]}}: visits

```
CallExpression[0,4]
/CallExpression !insert
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"remove"},{"type":"Identifier","name":"a","do":"replaceWith","args":["b",{"node":"self"}]}]}}: code

```
f();
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"remove"},{"type":"Identifier","name":"a","do":"replaceWith","args":["b",{"node":"self"}]}]}}: visits

```
Identifier[0,1]
Identifier[2,3] !remove !replaceWith: javascript syntax: the Identifier is not in the tree
```
