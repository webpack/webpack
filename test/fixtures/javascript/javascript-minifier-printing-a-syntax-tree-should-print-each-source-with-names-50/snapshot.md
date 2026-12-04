## tokenizes: tokens

```
export[0,6] default[7,14] comment[15,23|17,21|15,17]/* ([24,25] function[25,33] name[34,35] ([35,36] )[36,37] {[37,38] }[38,39] )[39,40] .[40,41] name[41,45] ([45,46] )[46,47] ;[47,48] export[49,55] default[56,63] comment[64,72|66,70|64,66]/* ([73,74] comment[74,82|76,80|74,76]/* function[83,91] ([92,93] )[93,94] {[95,96] }[96,97] )[97,98] ([98,99] )[99,100] ;[100,101] end=101
```

## parses: tree

```
Program[0,101] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,48]
    declaration: CallExpression[24,47]
      callee: MemberExpression[24,45]
        object: FunctionExpression[25,39]
          id: Identifier[34,35] name="f"
          body: BlockStatement[37,39]
        property: Identifier[41,45] name="call"
  body[1]: ExportDefaultDeclaration[49,101]
    declaration: CallExpression[73,100]
      callee: FunctionExpression[83,97]
        body: BlockStatement[95,97]
```

## parses: errors

```
warning[56,63]:duplicate-default-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'default' (1:56)
```

## prints {"mode":"minify","mangle":true,"sourceType":"module"}: code

```
throws: Duplicate export 'default'
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"module"}: code

```
throws: Duplicate export 'default'
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"module"}: code

```
throws: Duplicate export 'default'
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"module"}: code

```
throws: Duplicate export 'default'
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"module"}: code

```
throws: Duplicate export 'default'
```
