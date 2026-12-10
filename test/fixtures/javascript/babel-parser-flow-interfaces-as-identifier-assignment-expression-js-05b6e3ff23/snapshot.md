## tokenizes: tokens

```
name[0,9] =[10,11] string[12,17|13,16]="foo" ;[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="script"
  body: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,9] name="interface"
      right: Literal[12,17] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
