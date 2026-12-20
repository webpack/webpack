## tokenizes: tokens

```
name[0,3] ?.[3,5] ([5,6] name[6,7] ,[7,8] comment[9,16|11,14|9,11]/* )[16,17] comment[17,24|19,22|17,19]/* end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: ChainExpression[0,17]
      expression: CallExpression[0,17] optional
        callee: Identifier[0,3] name="foo"
        arguments: Identifier[6,7] name="x"
```

## prints {"mode":"beautify"}: code

```
foo?.(x);
```

## prints {"mode":"copy"}: code

```
foo?.(x, /* 1 */)/* 2 */

```
