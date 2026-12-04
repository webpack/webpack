## tokenizes: tokens

```
([0,1] function[1,9] *[9,10] ([11,12] )[12,13] {[14,15] name[16,26]="yield" ;[26,27] }[28,29] )[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: FunctionExpression[1,29] generator
      body: BlockStatement[14,29]
        body: ExpressionStatement[16,27]
          expression: Identifier[16,26] name="yield"
```

## parses: errors

```
warning[16,26]:yield-binding-identifier warning[16,26]:unexpected-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'yield' as identifier inside a generator (1:16)
```
