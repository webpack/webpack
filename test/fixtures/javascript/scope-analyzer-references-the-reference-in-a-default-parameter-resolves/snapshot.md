## tokenizes: tokens

```
name[5,8] name[9,10] =[11,12] num[13,14] ;[14,15] function[20,28] name[29,32] ([32,33] name[33,34] =[35,36] name[37,38] )[38,39] {[40,41] }[46,47] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body[0]: VariableDeclaration[5,15] kind="let"
    declarations: VariableDeclarator[9,14]
      id: Identifier[9,10] name="a"
      init: Literal[13,14] value=0 raw="0"
  body[1]: FunctionDeclaration[20,47]
    id: Identifier[29,32] name="foo"
    params: AssignmentPattern[33,38]
      left: Identifier[33,34] name="b"
      right: Identifier[37,38] name="a"
    body: BlockStatement[40,47]
```

## prints {"mode":"beautify"}: code

```
let a = 0;
function foo(b = a) {}
```

## prints {"mode":"minify"}: code

```
let a=0;function foo(b=a){}
```

## prints {"mode":"copy"}: code

```

				let a = 0;
				function foo(b = a) {
				}
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [9,10] <- 9#1 37#2
    foo [29,32]
    #2 function FunctionDeclaration@20
      arguments
      b [33,34] <- 33#2
```
