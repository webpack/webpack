## tokenizes: tokens

```
new[0,3] name[4,11] ;[11,12] name[12,18] .[18,19] name[19,23] ([23,24] num[24,25] )[25,26] ;[26,27] name[27,28] =[28,29] num[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: NewExpression[0,11]
      callee: Identifier[4,11] name="WeakMap"
  body[1]: ExpressionStatement[12,27]
    expression: CallExpression[12,26]
      callee: MemberExpression[12,23]
        object: Identifier[12,18] name="Object"
        property: Identifier[19,23] name="keys"
      arguments: Literal[24,25] value=1 raw="1"
  body[2]: ExpressionStatement[27,30]
    expression: AssignmentExpression[27,30] operator="="
      left: Identifier[27,28] name="x"
      right: Literal[29,30] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
new WeakMap();
Object.keys(1);
x = 1;
```

## prints {"mode":"minify"}: code

```
new WeakMap;Object.keys(1);x=1;
```

## prints {"mode":"minify","compress":{"toplevel":false,"builtinsEcma":5},"mangle":{"toplevel":false}}: code

```
new WeakMap,Object.keys(1),x=1;
```

## prints {"mode":"copy"}: code

```
new WeakMap;Object.keys(1);x=1
```
