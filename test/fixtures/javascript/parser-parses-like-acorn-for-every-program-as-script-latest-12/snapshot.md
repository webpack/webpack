## tokenizes: tokens

```
throw[0,5] new[6,9] name[10,15] ([15,16] string[16,19|17,18]="x" )[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ThrowStatement[0,20]
    argument: NewExpression[6,20]
      callee: Identifier[10,15] name="Error"
      arguments: Literal[16,19] value="x" raw="'x'"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throw new Error("x");
```
