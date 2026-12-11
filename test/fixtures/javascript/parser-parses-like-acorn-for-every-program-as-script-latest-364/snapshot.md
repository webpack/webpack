## tokenizes: tokens

```
name[0,1] =[2,3] string[4,10|5,9]="ab" end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,10] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,10] value="ab" raw="'a\\\rb'"
```

## prints {"mode":"beautify"}: code

```
x = "ab";
```

## prints {"mode":"minify"}: code

```
x="ab";
```

## prints {"mode":"copy"}: code

```
"x = 'a\\\rb'"
```
