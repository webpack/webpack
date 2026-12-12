## tokenizes: tokens

```
name[0,1] .[1,2] name[2,3] ([3,4] function[4,12] ([13,14] )[14,15] {[16,17] return[18,24] string[25,28|26,27]="c" ;[28,29] }[30,31] )[31,32] ;[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: CallExpression[0,32]
      callee: MemberExpression[0,3]
        object: Identifier[0,1] name="a"
        property: Identifier[2,3] name="b"
      arguments: FunctionExpression[4,31]
        body: BlockStatement[16,31]
          body: ReturnStatement[18,29]
            argument: Literal[25,28] value="c" raw="\"c\""
```

## prints {"mode":"beautify"}: code

```
a.b(
  function() {
    return "c";
  }
);
```

## prints {"mode":"minify"}: code

```
a.b(function(){return"c"});
```

## prints {"mode":"copy"}: code

```
a.b(function () { return "c"; });
```
