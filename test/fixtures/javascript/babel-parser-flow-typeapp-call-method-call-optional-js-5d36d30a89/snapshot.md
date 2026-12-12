## tokenizes: tokens

```
comment[0,8|2,8|0,2]// name[9,10] ?.[10,12] name[12,13] </>/<=/>=[13,14] name[14,15] </>/<=/>=[15,16] ([16,17] name[17,18] )[18,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[9,20]
    expression: BinaryExpression[9,19] operator=">"
      left: BinaryExpression[9,15] operator="<"
        left: ChainExpression[9,13]
          expression: MemberExpression[9,13] optional
            object: Identifier[9,10] name="o"
            property: Identifier[12,13] name="m"
        right: Identifier[14,15] name="T"
      right: Identifier[17,18] name="e"
```

## prints {"mode":"beautify"}: code

```
o?.m < T > e;
```

## prints {"mode":"minify"}: code

```
o?.m<T>e;
```

## prints {"mode":"copy"}: code

```
// @flow
o?.m<T>(e);

```
