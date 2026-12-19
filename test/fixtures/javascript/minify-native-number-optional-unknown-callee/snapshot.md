## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] name[6,13] .[13,14] name[14,21] ;[21,22] name[22,23] ?.[23,25] ([25,26] ([26,27] num[27,31] )[31,32] .[32,33] name[33,40] ([40,41] +/-[41,42] num[42,43] )[43,44] )[44,45] ;[45,46] name[46,53] .[53,54] name[54,57] ([57,58] string[58,82|59,81]="after-unknown-optional" )[82,83] ;[83,84] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="var"
    declarations: VariableDeclarator[4,21]
      id: Identifier[4,5] name="f"
      init: MemberExpression[6,21]
        object: Identifier[6,13] name="console"
        property: Identifier[14,21] name="unknown"
  body[1]: ExpressionStatement[22,46]
    expression: ChainExpression[22,45]
      expression: CallExpression[22,45] optional
        callee: Identifier[22,23] name="f"
        arguments: CallExpression[26,44]
          callee: MemberExpression[26,40]
            object: Literal[27,31] value=1.23 raw="1.23"
            property: Identifier[33,40] name="toFixed"
          arguments: UnaryExpression[41,43] prefix operator="-"
            argument: Literal[42,43] value=1 raw="1"
  body[2]: ExpressionStatement[46,84]
    expression: CallExpression[46,83]
      callee: MemberExpression[46,57]
        object: Identifier[46,53] name="console"
        property: Identifier[54,57] name="log"
      arguments: Literal[58,82] value="after-unknown-optional" raw="\"after-unknown-optional\""
```

## prints {"mode":"beautify"}: code

```
var f = console.unknown;
f?.(1.23.toFixed(-1));
console.log("after-unknown-optional");
```

## prints {"mode":"minify"}: code

```
var f=console.unknown;f?.(1.23.toFixed(-1));console.log("after-unknown-optional");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"ecma":2020}: code

```
(0,console.unknown)?.(1.23.toFixed(-1)),console.log(`after-unknown-optional`);
```

## prints {"mode":"copy"}: code

```
var f=console.unknown;f?.((1.23).toFixed(-1));console.log("after-unknown-optional");

```
