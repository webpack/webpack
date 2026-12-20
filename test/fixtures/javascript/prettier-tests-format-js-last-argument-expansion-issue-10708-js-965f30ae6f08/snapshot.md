## tokenizes: tokens

```
name[0,3] .[5,6] name[6,9] ([9,10] ([10,11] {[11,12] name[13,14] ,[14,15] name[16,17] :[17,18] {[19,20] comment[23,33|25,33|23,25]// }[35,36] }[36,37] )[37,38] =>[39,41] name[42,51] .[54,55] else[55,59] .[67,68] else[68,72] ([72,73] {[73,74] }[74,75] )[75,76] )[76,77] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body: ExpressionStatement[0,77]
    expression: CallExpression[0,77]
      callee: MemberExpression[0,9]
        object: Identifier[0,3] name="bob"
        property: Identifier[6,9] name="doL"
      arguments: ArrowFunctionExpression[10,76] expression
        params: ObjectPattern[11,37]
          properties[0]: Property[13,14] shorthand kind="init"
            key: Identifier[13,14] name="a"
            value: Identifier[13,14] name="a"
          properties[1]: Property[16,36] kind="init"
            key: Identifier[16,17] name="b"
            value: ObjectPattern[19,36]
        body: CallExpression[42,76]
          callee: MemberExpression[42,72]
            object: MemberExpression[42,59]
              object: Identifier[42,51] name="something"
              property: Identifier[55,59] name="else"
            property: Identifier[68,72] name="else"
          arguments: ObjectExpression[73,75]
```

## prints {"mode":"beautify"}: code

```
bob.doL(({ a, b: {} }) => something.else.else({}));
```

## prints {"mode":"minify"}: code

```
bob.doL(({a,b:{}})=>something.else.else({}));
```

## prints {"mode":"copy"}: code

```
bob
	.doL(({ a, b: {
		// comment
	}}) => something
		.else
      	.else({}))

```
