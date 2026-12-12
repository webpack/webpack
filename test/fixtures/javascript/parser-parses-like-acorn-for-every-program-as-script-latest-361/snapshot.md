## tokenizes: tokens

```
name[0,1] =[2,3] string[4,9|5,8]="a b" end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,9] value="a b" raw="'a b'"
```

## prints {"mode":"beautify"}: code

```
x = "a\u2028b";
```

## prints {"mode":"minify"}: code

```
x="a\u2028b";
```

## prints {"mode":"copy"}: code

```
x = 'a b'
```
