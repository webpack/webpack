## tokenizes: tokens

```
name[0,3] .[3,4] name[4,11] ([11,12] string[12,20|13,19]="./nope" )[20,21] ;[21,22] name[23,30] ([30,31] string[31,36|32,35]="./a" )[36,37] ;[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: ExpressionStatement[0,22]
    expression: CallExpression[0,21]
      callee: MemberExpression[0,11]
        object: Identifier[0,3] name="foo"
        property: Identifier[4,11] name="require"
      arguments: Literal[12,20] value="./nope" raw="\"./nope\""
  body[1]: ExpressionStatement[23,38]
    expression: CallExpression[23,37]
      callee: Identifier[23,30] name="require"
      arguments: Literal[31,36] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
foo.require("./nope");
require("./a");
```

## prints {"mode":"minify"}: code

```
foo.require("./nope");require("./a");
```

## prints {"mode":"copy"}: code

```
foo.require("./nope"); require("./a");
```
