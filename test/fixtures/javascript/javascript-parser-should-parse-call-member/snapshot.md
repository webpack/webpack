## tokenizes: tokens

```
name[0,3] .[3,4] name[4,7] ([7,8] string[8,20|9,19]="membertest" )[20,21] ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: CallExpression[0,21]
      callee: MemberExpression[0,7]
        object: Identifier[0,3] name="cde"
        property: Identifier[4,7] name="abc"
      arguments: Literal[8,20] value="membertest" raw="\"membertest\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
cde.abc("membertest");
```
