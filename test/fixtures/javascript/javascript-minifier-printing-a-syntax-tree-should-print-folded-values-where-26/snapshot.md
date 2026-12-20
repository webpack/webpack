## tokenizes: tokens

```
name[0,1] ([1,2] new[2,5] ([6,7] num[7,8] ?[9,10] name[11,12] .[12,13] name[13,14] ([14,15] )[15,16] :[17,18] name[19,20] )[20,21] )[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: CallExpression[0,22]
      callee: Identifier[0,1] name="g"
      arguments: NewExpression[2,21]
        callee: ConditionalExpression[7,20]
          test: Literal[7,8] value=1 raw="1"
          consequent: CallExpression[11,16]
            callee: MemberExpression[11,14]
              object: Identifier[11,12] name="a"
              property: Identifier[13,14] name="b"
          alternate: Identifier[19,20] name="c"
```

## prints {"mode":"beautify"}: code

```
g(new (1 ? a.b() : c)());
```

## prints {"mode":"minify"}: code

```
g(new(1?a.b():c));
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
g(new(a.b()));
```

## prints {"mode":"copy"}: code

```
g(new (1 ? a.b() : c))
```
