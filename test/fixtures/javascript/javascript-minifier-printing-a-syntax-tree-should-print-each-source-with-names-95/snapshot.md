## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] function[16,24] ([25,26] )[26,27] {[28,29] }[29,30] )[30,31] .[31,32] name[32,36] ([36,37] this[37,41] )[41,42] ;[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ExportDefaultDeclaration[0,43]
    declaration: CallExpression[15,42]
      callee: MemberExpression[15,36]
        object: FunctionExpression[16,30]
          body: BlockStatement[28,30]
        property: Identifier[32,36] name="call"
      arguments: ThisExpression[37,41]
```

## prints {"mode":"beautify"}: code

```
export default (function () {}).call(this);
```

## prints {"mode":"minify"}: code

```
export default(function(){}).call(this);
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
export default(function(){}).call(this)

```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
export default(function(){}).call(this);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
export default(function(){}).call(this);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
export default(function(){}).call(this);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
export default(function(){}).call(this);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
export default(function(){}).call(this);
```

## prints {"mode":"copy"}: code

```
export default (function () {}).call(this);
```
