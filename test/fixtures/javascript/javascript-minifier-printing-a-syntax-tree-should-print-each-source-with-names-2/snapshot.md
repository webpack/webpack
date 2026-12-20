## tokenizes: tokens

```
new[0,3] ([3,4] comment[4,8|6,6|4,6]/* function[8,16] ([16,17] )[17,18] {[18,19] function[19,27] name[28,29] ([29,30] )[30,31] {[31,32] }[32,33] }[33,34] ([34,35] )[35,36] )[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExpressionStatement[0,37]
    expression: NewExpression[0,37]
      callee: CallExpression[8,36]
        callee: FunctionExpression[8,34]
          body: BlockStatement[18,34]
            body: FunctionDeclaration[19,33]
              id: Identifier[28,29] name="s"
              body: BlockStatement[31,33]
```

## prints {"mode":"beautify"}: code

```
new (
  function () {
    function s() {}
  }()
)();
```

## prints {"mode":"minify"}: code

```
new(function(){function s(){}}());
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
new(function(){}());
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
new(function(){}());
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
new(function(){}());
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
new((function(){})())

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
new(function(){}());
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
new(function(){}());
```

## prints {"mode":"copy"}: code

```
new(/**/function(){function s(){}}())
```
