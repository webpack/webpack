## tokenizes: tokens

```
name[0,1] =[1,2] comment[2,15|4,13|2,4]/* name[15,16] ([16,17] [[17,18] name[18,19] ([19,20] )[20,21] ][21,22] )[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,23] operator="="
      left: Identifier[0,1] name="x"
      right: CallExpression[15,23]
        callee: Identifier[15,16] name="f"
        arguments: ArrayExpression[17,22]
          elements: CallExpression[18,21]
            callee: Identifier[18,19] name="g"
```

## prints {"mode":"beautify"}: code

```
x = f([g()]);
```

## prints {"mode":"minify"}: code

```
x=f([g()]);
```

## prints {"mode":"minify","compress":{"builtinsEcma":2015},"mangle":false}: code

```
x=f([g()]);
```

## prints {"mode":"copy"}: code

```
x=/*#__PURE__*/f([g()])
```
