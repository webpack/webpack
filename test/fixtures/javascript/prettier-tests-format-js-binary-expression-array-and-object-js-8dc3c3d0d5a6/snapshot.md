## tokenizes: tokens

```
name[0,3] =[4,5] name[6,9] ||[10,12] [[13,14] comment[17,27|19,27|17,19]// name[30,31] ,[31,32] ][33,34] name[36,39] =[40,41] name[42,45] ||[46,48] {[49,50] comment[53,63|55,63|53,55]// name[66,67] ,[67,68] }[69,70] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body[0]: ExpressionStatement[0,34]
    expression: AssignmentExpression[0,34] operator="="
      left: Identifier[0,3] name="foo"
      right: LogicalExpression[6,34] operator="||"
        left: Identifier[6,9] name="foo"
        right: ArrayExpression[13,34]
          elements: Identifier[30,31] name="a"
  body[1]: ExpressionStatement[36,70]
    expression: AssignmentExpression[36,70] operator="="
      left: Identifier[36,39] name="foo"
      right: LogicalExpression[42,70] operator="||"
        left: Identifier[42,45] name="foo"
        right: ObjectExpression[49,70]
          properties: Property[66,67] shorthand kind="init"
            key: Identifier[66,67] name="a"
            value: Identifier[66,67] name="a"
```

## prints {"mode":"beautify"}: code

```
foo = foo || [a];

foo =
  foo ||
  {
    a: a,
  };
```

## prints {"mode":"minify"}: code

```
foo=foo||[a];foo=foo||{a:a};
```

## prints {"mode":"copy"}: code

```
foo = foo || [
  // comment
  a,
]

foo = foo || {
  // comment
  a,
}

```
