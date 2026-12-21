## tokenizes: tokens

```
name[6,9] name[10,11] =[12,13] num[14,15] ;[15,16] function[22,30] name[31,32] ([32,33] )[33,34] {[35,36] return[37,43] name[44,45] +/-[46,47] name[48,49] ;[49,50] }[51,52] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body[0]: VariableDeclaration[6,16] kind="let"
    declarations: VariableDeclarator[10,15]
      id: Identifier[10,11] name="a"
      init: Literal[14,15] value=0 raw="0"
  body[1]: FunctionDeclaration[22,52]
    id: Identifier[31,32] name="f"
    body: BlockStatement[35,52]
      body: ReturnStatement[37,50]
        argument: BinaryExpression[44,49] operator="+"
          left: Identifier[44,45] name="a"
          right: Identifier[48,49] name="a"
```

## prints {"mode":"beautify"}: code

```
let a = 0;
function f() {
  return a + a;
}
```

## prints {"mode":"minify"}: code

```
let a=0;function f(){return a+a}
```

## prints {"mode":"copy"}: code

```

					let a = 0;
					function f() { return a + a; }
				
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [10,11] <- 10#1 44#2 48#2
    f [31,32]
    #2 function FunctionDeclaration@22
      arguments
```
