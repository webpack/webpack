## tokenizes: tokens

```
name[0,3] ?.[3,5] name[5,12] ([12,13] string[13,21|14,20]="./nope" )[21,22] ;[22,23] name[24,31] ([31,32] string[32,37|33,36]="./a" )[37,38] ;[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ExpressionStatement[0,23]
    expression: ChainExpression[0,22]
      expression: CallExpression[0,22]
        callee: MemberExpression[0,12] optional
          object: Identifier[0,3] name="foo"
          property: Identifier[5,12] name="require"
        arguments: Literal[13,21] value="./nope" raw="\"./nope\""
  body[1]: ExpressionStatement[24,39]
    expression: CallExpression[24,38]
      callee: Identifier[24,31] name="require"
      arguments: Literal[32,37] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
foo?.require("./nope");
require("./a");
```

## prints {"mode":"minify"}: code

```
foo?.require("./nope");require("./a");
```

## prints {"mode":"copy"}: code

```
foo?.require("./nope"); require("./a");
```
