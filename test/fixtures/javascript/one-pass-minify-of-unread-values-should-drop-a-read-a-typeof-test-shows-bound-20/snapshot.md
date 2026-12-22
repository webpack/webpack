## tokenizes: tokens

```
name[0,1] ;[1,2] typeof[2,8] name[9,10] </>/<=/>=[10,11] string[11,14|12,13]="u" &&[14,16] name[16,17] ;[17,18] name[18,21] name[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body[0]: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="x"
  body[1]: ExpressionStatement[2,18]
    expression: LogicalExpression[2,17] operator="&&"
      left: BinaryExpression[2,14] operator="<"
        left: UnaryExpression[2,10] prefix operator="typeof"
          argument: Identifier[9,10] name="y"
        right: Literal[11,14] value="u" raw="\"u\""
      right: Identifier[16,17] name="y"
  body[2]: VariableDeclaration[18,23] kind="let"
    declarations: VariableDeclarator[22,23]
      id: Identifier[22,23] name="y"
```

## prints {"mode":"beautify"}: code

```
x;
typeof y < "u" && y;
let y;
```

## prints {"mode":"minify"}: code

```
x;typeof y<"u"&&y;let y;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
x,typeof y<"u"&&y;let y;
```

## prints {"mode":"copy"}: code

```
x;typeof y<"u"&&y;let y
```
