## tokenizes: tokens

```
name[0,1] =[2,3] string[4,15|5,14]="😀" end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,15] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,15] value="😀" raw="'\\u{1F600}'"
```

## prints {"mode":"beautify"}: code

```
x = "😀";
```

## prints {"mode":"minify"}: code

```
x="😀";
```

## prints {"mode":"copy"}: code

```
x = '\u{1F600}'
```
