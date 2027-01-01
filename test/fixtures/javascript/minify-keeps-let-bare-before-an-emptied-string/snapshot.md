## tokenizes: tokens

```
name[0,3] +/-[3,4] string[4,7|5,6]="s" ;[7,8] ([9,10] name[10,13] )[13,14] [[14,15] num[15,16] ][16,17] +/-[17,18] string[18,21|19,20]="s" ;[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="script"
  body[0]: ExpressionStatement[0,8]
    expression: BinaryExpression[0,7] operator="+"
      left: Identifier[0,3] name="let"
      right: Literal[4,7] value="s" raw="\"s\""
  body[1]: ExpressionStatement[9,22]
    expression: BinaryExpression[9,21] operator="+"
      left: MemberExpression[9,17] computed
        object: Identifier[10,13] name="let"
        property: Literal[15,16] value=0 raw="0"
      right: Literal[18,21] value="s" raw="\"s\""
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"script"}: code

```
let+"";(let)[0]+"";
```
