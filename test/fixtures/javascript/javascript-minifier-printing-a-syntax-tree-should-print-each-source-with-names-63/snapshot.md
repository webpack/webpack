## tokenizes: tokens

```
name[0,1] </>/<=/>=[2,3] regexp[4,12|5,11]=/script/ .[12,13] name[13,17] ([17,18] name[18,19] )[19,20] ;[20,21] name[22,23] </>/<=/>=[24,25] regexp[26,29|27,28]=/x/ ;[29,30] name[31,32] ([32,33] regexp[33,36|34,35]=/a/ ,[36,37] regexp[38,46|39,45]=/script/ )[46,47] ;[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body[0]: ExpressionStatement[0,21]
    expression: BinaryExpression[0,20] operator="<"
      left: Identifier[0,1] name="a"
      right: CallExpression[4,20]
        callee: MemberExpression[4,17]
          object: Literal[4,12] raw="/script/"
          property: Identifier[13,17] name="test"
        arguments: Identifier[18,19] name="b"
  body[1]: ExpressionStatement[22,30]
    expression: BinaryExpression[22,29] operator="<"
      left: Identifier[22,23] name="a"
      right: Literal[26,29] raw="/x/"
  body[2]: ExpressionStatement[31,48]
    expression: CallExpression[31,47]
      callee: Identifier[31,32] name="f"
      arguments[0]: Literal[33,36] raw="/a/"
      arguments[1]: Literal[38,46] raw="/script/"
```

## prints {"mode":"beautify"}: code

```
a < /script/.test(b);
a < /x/;
f(/a/, /script/);
```

## prints {"mode":"minify"}: code

```
a< /script/.test(b);a</x/;f(/a/,/script/);
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
a< /script/.test(b),a</x/,f(/a/,/script/);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
a< /script/.test(b),a</x/,f(/a/,/script/);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
a< /script/.test(b),a</x/,f(/a/,/script/);
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
a< /script/.test(b),a</x/,f(/a/,/script/)

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
a< /script/.test(b),a</x/,f(/a/,/script/);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
a< /script/.test(b),a</x/,f(/a/,/script/);
```

## prints {"mode":"copy"}: code

```
a < /script/.test(b); a < /x/; f(/a/, /script/);
```
