## tokenizes: tokens

```
comment[0,74|2,74|0,2]// comment[75,144|77,144|75,77]// name[145,146] ?[147,148] name[149,154] ([155,156] ...[156,159] name[159,160] )[160,161] =>[162,164] ([165,166] name[166,167] )[167,168] :[169,170] name[171,172] =>[173,175] name[176,177] ;[177,178] end=179
```

## parses: tree

```
Program[0,179] sourceType="module"
  body: ExpressionStatement[145,178]
    expression: ConditionalExpression[145,177]
      test: Identifier[145,146] name="a"
      consequent: ArrowFunctionExpression[149,168] expression async
        params: RestElement[156,160]
          argument: Identifier[159,160] name="b"
        body: Identifier[166,167] name="c"
      alternate: ArrowFunctionExpression[171,177] expression
        params: Identifier[171,172] name="d"
        body: Identifier[176,177] name="e"
```

## prints {"mode":"beautify"}: code

```
a ? async (...b) => c : (d) => e;
```

## prints {"mode":"minify"}: code

```
a?async(...b)=>c:d=>e;
```

## prints {"mode":"copy"}: code

```
// `async (...b) =>` can only be an arrow function, so its body can have a
// return type even if it is not followed by `:`, like in TypeScript.
a ? async (...b) => (c) : d => e;

```
