## tokenizes: tokens

```
new[0,3] ([3,4] function[4,12] ([12,13] )[13,14] {[14,15] }[15,16] ,[16,17] comment[18,23|20,21|18,20]/* name[24,25] )[25,26] ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: NewExpression[0,26]
      callee: SequenceExpression[4,25]
        expressions[0]: FunctionExpression[4,16]
          body: BlockStatement[14,16]
        expressions[1]: Identifier[24,25] name="a"
```

## prints {"mode":"beautify"}: code

```
new (function () {}, a)();
```

## prints {"mode":"minify"}: code

```
new(function(){},a);
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
new a;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
new/*c*/a;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
new/*c*/a;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
new/*c*/a

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
new a;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
new a;
```

## prints {"mode":"copy"}: code

```
new(function(){}, /*c*/ a);
```
