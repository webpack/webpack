## tokenizes: tokens

```
name[0,4] ?.[4,6] ([6,7] )[7,8] name[10,14] ?.[14,16] ([16,17] name[17,18] ,[18,19] name[20,21] )[21,22] name[24,25] ?.[25,27] name[27,31] ?.[31,33] ([33,34] )[34,35] name[37,38] ?.[38,40] name[40,44] ?.[44,46] ([46,47] name[47,48] ,[48,49] name[50,51] )[51,52] name[54,55] .[55,56] name[56,60] ?.[60,62] ([62,63] )[63,64] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: ChainExpression[0,8]
      expression: CallExpression[0,8] optional
        callee: Identifier[0,4] name="func"
  body[1]: ExpressionStatement[10,22]
    expression: ChainExpression[10,22]
      expression: CallExpression[10,22] optional
        callee: Identifier[10,14] name="func"
        arguments[0]: Identifier[17,18] name="a"
        arguments[1]: Identifier[20,21] name="b"
  body[2]: ExpressionStatement[24,35]
    expression: ChainExpression[24,35]
      expression: CallExpression[24,35] optional
        callee: MemberExpression[24,31] optional
          object: Identifier[24,25] name="a"
          property: Identifier[27,31] name="func"
  body[3]: ExpressionStatement[37,52]
    expression: ChainExpression[37,52]
      expression: CallExpression[37,52] optional
        callee: MemberExpression[37,44] optional
          object: Identifier[37,38] name="a"
          property: Identifier[40,44] name="func"
        arguments[0]: Identifier[47,48] name="a"
        arguments[1]: Identifier[50,51] name="b"
  body[4]: ExpressionStatement[54,64]
    expression: ChainExpression[54,64]
      expression: CallExpression[54,64] optional
        callee: MemberExpression[54,60]
          object: Identifier[54,55] name="a"
          property: Identifier[56,60] name="func"
```

## prints {"mode":"beautify"}: code

```
func?.();

func?.(a, b);

a?.func?.();

a?.func?.(a, b);

a.func?.();
```

## prints {"mode":"minify"}: code

```
func?.();func?.(a,b);a?.func?.();a?.func?.(a,b);a.func?.();
```

## prints {"mode":"copy"}: code

```
func?.()

func?.(a, b)

a?.func?.()

a?.func?.(a, b)

a.func?.()
```
