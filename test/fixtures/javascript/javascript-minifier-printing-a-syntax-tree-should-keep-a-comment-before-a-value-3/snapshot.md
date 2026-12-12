## tokenizes: tokens

```
throw[0,5] ([6,7] new[8,11] comment[12,15|14,15|12,14]// name[17,22] ([23,24] string[25,28|26,27]="x" )[29,30] )[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ThrowStatement[0,32]
    argument: NewExpression[8,30]
      callee: Identifier[17,22] name="Error"
      arguments: Literal[25,28] value="x" raw="'x'"
```

## prints {"mode":"beautify"}: code

```
throw new Error("x");
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"}}: code

```
//c
throw Error("x");
```

## prints {"mode":"copy"}: code

```
throw ( new //c
 Error ( 'x' ) )
```
