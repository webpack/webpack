## tokenizes: tokens

```
name[0,7] ([7,8] comment[9,13|11,13|9,11]// string[14,19|15,18]="foo" )[20,21] ;[21,22] name[23,30] .[30,31] name[31,38] ([38,39] comment[39,43|41,43|39,41]// string[44,49|45,48]="foo" )[49,50] ;[50,51] name[52,59] .[59,60] name[60,67] .[67,68] name[68,73] ([73,74] comment[74,78|76,78|74,76]// string[79,84|80,83]="foo" )[84,85] ;[85,86] name[88,92] ([92,93] comment[94,98|96,98|94,96]// string[99,104|100,103]="foo" )[105,106] ;[106,107] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body[0]: ExpressionStatement[0,22]
    expression: CallExpression[0,21]
      callee: Identifier[0,7] name="require"
      arguments: Literal[14,19] value="foo" raw="\"foo\""
  body[1]: ExpressionStatement[23,51]
    expression: CallExpression[23,50]
      callee: MemberExpression[23,38]
        object: Identifier[23,30] name="require"
        property: Identifier[31,38] name="resolve"
      arguments: Literal[44,49] value="foo" raw="\"foo\""
  body[2]: ExpressionStatement[52,86]
    expression: CallExpression[52,85]
      callee: MemberExpression[52,73]
        object: MemberExpression[52,67]
          object: Identifier[52,59] name="require"
          property: Identifier[60,67] name="resolve"
        property: Identifier[68,73] name="paths"
      arguments: Literal[79,84] value="foo" raw="\"foo\""
  body[3]: ExpressionStatement[88,107]
    expression: CallExpression[88,106]
      callee: Identifier[88,92] name="call"
      arguments: Literal[99,104] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
require("foo");
require.resolve("foo");
require.resolve.paths("foo");

call("foo");
```

## prints {"mode":"minify"}: code

```
require("foo");require.resolve("foo");require.resolve.paths("foo");call("foo");
```

## prints {"mode":"copy"}: code

```
require(
// 1
"foo"
);
require.resolve(// 2
"foo");
require.resolve.paths(// 3
"foo");

call(
// 4
"foo"
);

```
