## tokenizes: tokens

```
name[0,6] .[6,7] name[7,8] =[8,9] num[9,10] ;[10,11] name[11,18] .[18,19] name[19,22] ([22,23] name[23,29] .[29,30] name[30,39] )[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: MemberExpression[0,8]
        object: Identifier[0,6] name="Number"
        property: Identifier[7,8] name="x"
      right: Literal[9,10] value=1 raw="1"
  body[1]: ExpressionStatement[11,40]
    expression: CallExpression[11,40]
      callee: MemberExpression[11,22]
        object: Identifier[11,18] name="console"
        property: Identifier[19,22] name="log"
      arguments: MemberExpression[23,39]
        object: Identifier[23,29] name="Number"
        property: Identifier[30,39] name="MIN_VALUE"
```

## prints {"mode":"beautify"}: code

```
Number.x = 1;
console.log(Number.MIN_VALUE);
```

## prints {"mode":"minify"}: code

```
Number.x=1;console.log(Number.MIN_VALUE);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Number.x=1,console.log(5e-324);
```

## prints {"mode":"copy"}: code

```
Number.x=1;console.log(Number.MIN_VALUE)
```
