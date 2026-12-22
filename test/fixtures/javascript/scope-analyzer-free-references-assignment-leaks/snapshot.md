## tokenizes: tokens

```
function[5,13] name[14,19] ([19,20] )[20,21] {[22,23] name[29,30] =[31,32] num[33,35] ;[35,36] }[41,42] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[5,42]
    id: Identifier[14,19] name="outer"
    body: BlockStatement[22,42]
      body: ExpressionStatement[29,36]
        expression: AssignmentExpression[29,35] operator="="
          left: Identifier[29,30] name="x"
          right: Literal[33,35] value=20 raw="20"
```

## prints {"mode":"beautify"}: code

```
function outer() {
  x = 20;
}
```

## prints {"mode":"minify"}: code

```
function outer(){x=20}
```

## prints {"mode":"copy"}: code

```

				function outer() {
					x = 20;
				}
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    outer [14,19]
    #2 function FunctionDeclaration@5
      arguments
free: x 29#2
```
