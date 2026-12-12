## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] regexp[5,10|6,7|8,10]=/a/ig ,[10,11] regexp[12,21|13,14|15,21]=/b/ymgsid ][21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: AssignmentExpression[0,22] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,22]
        elements[0]: Literal[5,10] raw="/a/ig"
        elements[1]: Literal[12,21] raw="/b/ymgsid"
```

## prints {"mode":"beautify"}: code

```
x = [/a/gi, /b/dgimsy];
```

## prints {"mode":"minify"}: code

```
x=[/a/gi,/b/dgimsy];
```

## prints {"mode":"copy"}: code

```
x = [/a/ig, /b/ymgsid]
```
