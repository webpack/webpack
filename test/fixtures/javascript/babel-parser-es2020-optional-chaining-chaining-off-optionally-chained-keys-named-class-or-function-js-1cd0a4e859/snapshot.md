## tokenizes: tokens

```
name[0,3] ?.[3,5] class[5,10] .[10,11] name[11,14] name[15,18] ?.[18,20] function[20,28] .[28,29] name[29,32] name[33,36] ?.[36,38] name[38,41] ?.[41,43] class[43,48] .[48,49] name[49,52] name[53,56] ?.[56,58] function[58,66] ?.[66,68] name[68,71] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: ChainExpression[0,14]
      expression: MemberExpression[0,14]
        object: MemberExpression[0,10] optional
          object: Identifier[0,3] name="foo"
          property: Identifier[5,10] name="class"
        property: Identifier[11,14] name="bar"
  body[1]: ExpressionStatement[15,32]
    expression: ChainExpression[15,32]
      expression: MemberExpression[15,32]
        object: MemberExpression[15,28] optional
          object: Identifier[15,18] name="foo"
          property: Identifier[20,28] name="function"
        property: Identifier[29,32] name="bar"
  body[2]: ExpressionStatement[33,52]
    expression: ChainExpression[33,52]
      expression: MemberExpression[33,52]
        object: MemberExpression[33,48] optional
          object: MemberExpression[33,41] optional
            object: Identifier[33,36] name="foo"
            property: Identifier[38,41] name="bar"
          property: Identifier[43,48] name="class"
        property: Identifier[49,52] name="bar"
  body[3]: ExpressionStatement[53,71]
    expression: ChainExpression[53,71]
      expression: MemberExpression[53,71] optional
        object: MemberExpression[53,66] optional
          object: Identifier[53,56] name="foo"
          property: Identifier[58,66] name="function"
        property: Identifier[68,71] name="bar"
```

## prints {"mode":"beautify"}: code

```
foo?.class.bar;
foo?.function.bar;
foo?.bar?.class.bar;
foo?.function?.bar;
```

## prints {"mode":"minify"}: code

```
foo?.class.bar;foo?.function.bar;foo?.bar?.class.bar;foo?.function?.bar;
```

## prints {"mode":"copy"}: code

```
foo?.class.bar
foo?.function.bar
foo?.bar?.class.bar
foo?.function?.bar

```
