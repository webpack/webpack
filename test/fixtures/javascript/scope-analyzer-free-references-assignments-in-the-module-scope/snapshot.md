## tokenizes: tokens

```
var[5,8] name[9,10] =[11,12] num[13,15] ;[15,16] name[21,22] =[23,24] num[25,28] ;[28,29] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: VariableDeclaration[5,16] kind="var"
    declarations: VariableDeclarator[9,15]
      id: Identifier[9,10] name="x"
      init: Literal[13,15] value=20 raw="20"
  body[1]: ExpressionStatement[21,29]
    expression: AssignmentExpression[21,28] operator="="
      left: Identifier[21,22] name="x"
      right: Literal[25,28] value=300 raw="300"
```

## prints {"mode":"beautify"}: code

```
var x = 20;
x = 300;
```

## prints {"mode":"minify"}: code

```
var x=20;x=300;
```

## prints {"mode":"copy"}: code

```

				var x = 20;
				x = 300;
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    x [9,10] <- 9#1 21#1
```
