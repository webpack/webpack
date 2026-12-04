## tokenizes: tokens

```
name[0,17] =[18,19] name[20,36] ;[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ExpressionStatement[0,37]
    expression: AssignmentExpression[0,36] operator="="
      left: Identifier[0,17] name="abcdefghijklmnopé"
      right: Identifier[20,36] name="abcdefghijklmnop"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
abcdefghijklmnopé=abcdefghijklmnop;
```
