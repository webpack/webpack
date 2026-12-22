## tokenizes: tokens

```
function[5,13] name[14,15] ([15,16] )[16,17] {[18,19] }[19,20] function[25,33] name[34,37] ([37,38] )[38,39] {[40,41] name[47,50] name[51,52] =[53,54] name[55,56] ([56,57] )[57,58] ;[58,59] }[64,65] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: FunctionDeclaration[5,20]
    id: Identifier[14,15] name="a"
    body: BlockStatement[18,20]
  body[1]: FunctionDeclaration[25,65]
    id: Identifier[34,37] name="foo"
    body: BlockStatement[40,65]
      body: VariableDeclaration[47,59] kind="let"
        declarations: VariableDeclarator[51,58]
          id: Identifier[51,52] name="b"
          init: CallExpression[55,58]
            callee: Identifier[55,56] name="a"
```

## prints {"mode":"beautify"}: code

```
function a() {}
function foo() {
  let b = a();
}
```

## prints {"mode":"minify"}: code

```
function a(){}function foo(){let b=a()}
```

## prints {"mode":"copy"}: code

```

				function a() {}
				function foo() {
					let b = a();
				}
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [14,15] <- 55#3
    foo [34,37]
    #2 function FunctionDeclaration@5
      arguments
    #3 function FunctionDeclaration@25
      arguments
      b [51,52] <- 51#3
```
