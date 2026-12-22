## tokenizes: tokens

```
function[5,13] name[14,15] ([15,16] )[16,17] {[18,19] }[19,20] name[25,26] ([26,27] )[27,28] ;[28,29] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: FunctionDeclaration[5,20]
    id: Identifier[14,15] name="a"
    body: BlockStatement[18,20]
  body[1]: ExpressionStatement[25,29]
    expression: CallExpression[25,28]
      callee: Identifier[25,26] name="a"
```

## prints {"mode":"beautify"}: code

```
function a() {}
a();
```

## prints {"mode":"minify"}: code

```
function a(){}a();
```

## prints {"mode":"copy"}: code

```

				function a() {}
				a();
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [14,15] <- 25#1
    #2 function FunctionDeclaration@5
      arguments
```
