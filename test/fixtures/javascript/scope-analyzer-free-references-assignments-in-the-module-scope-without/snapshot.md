## tokenizes: tokens

```
name[5,6] =[7,8] num[9,12] ;[12,13] name[18,19] =[20,21] num[22,25] ;[25,26] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExpressionStatement[5,13]
    expression: AssignmentExpression[5,12] operator="="
      left: Identifier[5,6] name="x"
      right: Literal[9,12] value=300 raw="300"
  body[1]: ExpressionStatement[18,26]
    expression: AssignmentExpression[18,25] operator="="
      left: Identifier[18,19] name="x"
      right: Literal[22,25] value=300 raw="300"
```

## prints {"mode":"beautify"}: code

```
x = 300;
x = 300;
```

## prints {"mode":"minify"}: code

```
x=300;x=300;
```

## prints {"mode":"copy"}: code

```

				x = 300;
				x = 300;
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
free: x 5#1, x 18#1
```
