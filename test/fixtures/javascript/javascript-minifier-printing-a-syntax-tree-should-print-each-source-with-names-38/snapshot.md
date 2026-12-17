## tokenizes: tokens

```
import[0,6] ([6,7] string[7,10|8,9]="a" ,[10,11] ([12,13] name[13,14] ,[14,15] name[16,17] )[17,18] )[18,19] ;[19,20] new[21,24] ([25,26] import[26,32] ([32,33] string[33,36|34,35]="a" )[36,37] )[37,38] ;[38,39] new[40,43] name[44,45] ([45,46] import[46,52] ([52,53] string[53,56|54,55]="a" )[56,57] )[57,58] ;[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body[0]: ExpressionStatement[0,20]
    expression: ImportExpression[0,19]
      source: Literal[7,10] value="a" raw="\"a\""
      options: SequenceExpression[13,17]
        expressions[0]: Identifier[13,14] name="b"
        expressions[1]: Identifier[16,17] name="c"
  body[1]: ExpressionStatement[21,39]
    expression: NewExpression[21,38]
      callee: ImportExpression[26,37]
        source: Literal[33,36] value="a" raw="\"a\""
  body[2]: ExpressionStatement[40,59]
    expression: NewExpression[40,58]
      callee: Identifier[44,45] name="A"
      arguments: ImportExpression[46,57]
        source: Literal[53,56] value="a" raw="\"a\""
```

## prints {"mode":"beautify"}: code

```
import("a", (b, c));
new (import("a"))();
new A(import("a"));
```

## prints {"mode":"minify"}: code

```
import("a",(b,c));new(import("a"));new A(import("a"));
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
import("a",(b,c)),new(import("a")),new A(import("a"));
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
import("a",(b,c)),new(import("a")),new A(import("a"));
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
import("a",(b,c)),new(import("a")),new A(import("a"));
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
import("a",(b,c)),new(import("a")),new A(import("a"))

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
import("a",(b,c)),new(import("a")),new A(import("a"));
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
import("a",(b,c)),new(import("a")),new A(import("a"));
```

## prints {"mode":"copy"}: code

```
import("a", (b, c)); new (import("a")); new A(import("a"));
```
