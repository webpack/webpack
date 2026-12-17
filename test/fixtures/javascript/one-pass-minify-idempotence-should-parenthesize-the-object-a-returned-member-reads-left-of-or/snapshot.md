## tokenizes: tokens

```
([0,1] name[1,2] =>[2,4] name[4,5] .[5,6] name[6,7] )[7,8] ([8,9] {[9,10] name[10,11] :[11,12] num[12,13] }[13,14] )[14,15] ||[15,17] name[17,18] ([18,19] )[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: LogicalExpression[0,20] operator="||"
      left: CallExpression[0,15]
        callee: ArrowFunctionExpression[1,7] expression
          params: Identifier[1,2] name="d"
          body: MemberExpression[4,7]
            object: Identifier[4,5] name="d"
            property: Identifier[6,7] name="b"
        arguments: ObjectExpression[9,14]
          properties: Property[10,13] kind="init"
            key: Identifier[10,11] name="a"
            value: Literal[12,13] value=1 raw="1"
      right: CallExpression[17,20]
        callee: Identifier[17,18] name="f"
```

## prints {"mode":"beautify"}: code

```
((d) => d.b)({ a: 1 }) || f();
```

## prints {"mode":"minify"}: code

```
(d=>d.b)({a:1})||f();
```

## prints {"mode":"copy"}: code

```
(d=>d.b)({a:1})||f();
```
