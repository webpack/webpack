## tokenizes: tokens

```
new[0,3] ([4,5] import[5,11] ([11,12] string[12,17|13,16]="foo" )[17,18] )[18,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: NewExpression[0,19]
      callee: ImportExpression[5,18]
        source: Literal[12,17] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
new (import("foo"))();
```

## prints {"mode":"minify"}: code

```
new(import("foo"));
```

## prints {"mode":"copy"}: code

```
new (import("foo"));

```
