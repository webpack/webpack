## tokenizes: tokens

```
function[5,13] name[14,19] ([19,20] )[20,21] {[22,23] function[29,37] name[38,43] ([43,44] )[44,45] {[46,47] name[54,55] =[56,57] num[58,60] ;[60,61] }[67,68] var[74,77] name[78,79] ;[79,80] }[85,86] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body: FunctionDeclaration[5,86]
    id: Identifier[14,19] name="outer"
    body: BlockStatement[22,86]
      body[0]: FunctionDeclaration[29,68]
        id: Identifier[38,43] name="inner"
        body: BlockStatement[46,68]
          body: ExpressionStatement[54,61]
            expression: AssignmentExpression[54,60] operator="="
              left: Identifier[54,55] name="x"
              right: Literal[58,60] value=20 raw="20"
      body[1]: VariableDeclaration[74,80] kind="var"
        declarations: VariableDeclarator[78,79]
          id: Identifier[78,79] name="x"
```

## prints {"mode":"beautify"}: code

```
function outer() {
  function inner() {
    x = 20;
  }
  var x;
}
```

## prints {"mode":"minify"}: code

```
function outer(){function inner(){x=20}var x}
```

## prints {"mode":"copy"}: code

```

				function outer() {
					function inner() {
						x = 20;
					}
					var x;
				}
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    outer [14,19]
    #2 function FunctionDeclaration@5
      arguments
      inner [38,43]
      x [78,79] <- 54#3
      #3 function FunctionDeclaration@29
        arguments
```
