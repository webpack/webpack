## tokenizes: tokens

```
comment[0,13|2,11|0,2]/* name[13,14] ([14,15] [[15,16] name[16,17] ([17,18] )[18,19] ,[19,20] num[20,21] ][21,22] ,[22,23] {[23,24] name[24,25] :[25,26] name[26,27] ([27,28] )[28,29] }[29,30] )[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[13,31]
    expression: CallExpression[13,31]
      callee: Identifier[13,14] name="f"
      arguments[0]: ArrayExpression[15,22]
        elements[0]: CallExpression[16,19]
          callee: Identifier[16,17] name="g"
        elements[1]: Literal[20,21] value=1 raw="1"
      arguments[1]: ObjectExpression[23,30]
        properties: Property[24,29] kind="init"
          key: Identifier[24,25] name="a"
          value: CallExpression[26,29]
            callee: Identifier[26,27] name="h"
```

## prints {"mode":"beautify"}: code

```
f([g(), 1], { a: h() });
```

## prints {"mode":"minify"}: code

```
f([g(),1],{a:h()});
```

## prints {"mode":"minify","compress":{"builtinsEcma":2015},"mangle":false}: code

```
g(),h();
```

## prints {"mode":"copy"}: code

```
/*#__PURE__*/f([g(),1],{a:h()})
```
