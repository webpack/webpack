## tokenizes: tokens

```
name[0,1] =[2,3] import[4,10] .[10,11] name[11,16] ([16,17] string[17,20|18,19]="y" )[20,21] ;[21,22] import[23,29] .[29,30] name[30,36] ([36,37] string[37,40|38,39]="z" )[40,41] ;[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body[0]: ExpressionStatement[0,22]
    expression: AssignmentExpression[0,21] operator="="
      left: Identifier[0,1] name="x"
      right: ImportExpression[4,21] phase="defer"
        source: Literal[17,20] value="y" raw="\"y\""
  body[1]: ExpressionStatement[23,42]
    expression: ImportExpression[23,41] phase="source"
      source: Literal[37,40] value="z" raw="\"z\""
```

## prints {"mode":"beautify"}: code

```
x = import.defer("y");
import.source("z");
```

## prints {"mode":"minify"}: code

```
x=import.defer("y");import.source("z");
```
