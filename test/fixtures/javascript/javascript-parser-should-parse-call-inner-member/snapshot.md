## tokenizes: tokens

```
name[0,3] .[3,4] name[4,7] .[7,8] name[8,11] ([11,12] string[12,19|13,18]="inner" )[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: CallExpression[0,20]
      callee: MemberExpression[0,11]
        object: MemberExpression[0,7]
          object: Identifier[0,3] name="cde"
          property: Identifier[4,7] name="ddd"
        property: Identifier[8,11] name="abc"
      arguments: Literal[12,19] value="inner" raw="\"inner\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
cde.ddd.abc("inner");
```
