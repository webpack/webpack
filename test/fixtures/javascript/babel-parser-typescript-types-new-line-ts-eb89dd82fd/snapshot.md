## tokenizes: tokens

```
name[0,4] name[5,8] =[9,10] name[11,17] ;[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: Identifier[0,4] name="type"
  body[1]: ExpressionStatement[5,18]
    expression: AssignmentExpression[5,17] operator="="
      left: Identifier[5,8] name="Foo"
      right: Identifier[11,17] name="string"
```

## prints {"mode":"beautify"}: code

```
type;
Foo = string;
```

## prints {"mode":"minify"}: code

```
type;Foo=string;
```

## prints {"mode":"copy"}: code

```
type
Foo = string;

```
