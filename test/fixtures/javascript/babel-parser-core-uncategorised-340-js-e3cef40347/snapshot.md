## tokenizes: tokens

```
name[0,3] .[3,4] in[4,6] {[7,8] }[8,9] regexp[10,15|11,14]=/foo/ end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: MemberExpression[0,6]
      object: Identifier[0,3] name="foo"
      property: Identifier[4,6] name="in"
  body[1]: BlockStatement[7,9]
  body[2]: ExpressionStatement[10,15]
    expression: Literal[10,15] raw="/foo/"
```

## prints {"mode":"beautify"}: code

```
foo.in;
{}
/foo/;
```

## prints {"mode":"minify"}: code

```
foo.in;{}/foo/;
```

## prints {"mode":"copy"}: code

```
foo.in
{}
/foo/
```
