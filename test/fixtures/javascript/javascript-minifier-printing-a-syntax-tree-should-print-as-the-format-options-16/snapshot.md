## tokenizes: tokens

```
name[0,1] =[2,3] string[4,16|5,15]="é😀" end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,16] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,16] value="é😀" raw="'é\\u{1F600}'"
```

## prints {"mode":"beautify"}: code

```
x = "é😀";
```

## prints {"mode":"minify"}: code

```
x="é😀";
```

## prints {"mode":"minify","ecma":2015,"format":{"ascii_only":true,"safari10":true}}: code

```
x="\xe9\ud83d\ude00";
```

## prints {"mode":"copy"}: code

```
x = 'é\u{1F600}'
```
