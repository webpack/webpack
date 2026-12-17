## tokenizes: tokens

```
new[0,3] ([4,5] name[5,12] ([12,13] )[13,14] )[14,15] ([15,16] )[16,17] new[18,21] name[22,29] ([29,30] )[30,31] ([31,32] )[32,33] new[35,38] ([39,40] name[40,47] ([47,48] )[48,49] )[49,50] ([50,51] name[51,58] ([58,59] )[59,60] )[60,61] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: NewExpression[0,17]
      callee: CallExpression[5,14]
        callee: Identifier[5,12] name="factory"
  body[1]: ExpressionStatement[18,33]
    expression: CallExpression[18,33]
      callee: NewExpression[18,31]
        callee: Identifier[22,29] name="factory"
  body[2]: ExpressionStatement[35,61]
    expression: NewExpression[35,61]
      callee: CallExpression[40,49]
        callee: Identifier[40,47] name="factory"
      arguments: CallExpression[51,60]
        callee: Identifier[51,58] name="factory"
```

## prints {"mode":"beautify"}: code

```
new (factory())();
(new factory())();

new (factory())(factory());
```

## prints {"mode":"minify"}: code

```
new(factory());(new factory)();new(factory())(factory());
```

## prints {"mode":"copy"}: code

```
new (factory())()
new factory()()

new (factory())(factory())

```
