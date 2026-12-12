## tokenizes: tokens

```
name[0,5] import[6,12] ([13,14] name[14,19] import[20,26] ([28,29] string[29,34|30,33]="foo" )[34,35] )[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: AwaitExpression[0,36]
      argument: ImportExpression[6,36]
        source: AwaitExpression[14,35]
          argument: ImportExpression[20,35]
            source: Literal[29,34] value="foo" raw="'foo'"
```

## prints {"mode":"beautify"}: code

```
await import(await import("foo"));
```

## prints {"mode":"copy"}: code

```
await import (await import  ('foo'))
```
