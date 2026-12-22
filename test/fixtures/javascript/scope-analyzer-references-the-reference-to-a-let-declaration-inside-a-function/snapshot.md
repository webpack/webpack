## tokenizes: tokens

```
name[6,9] name[10,11] =[12,13] num[14,15] ;[15,16] function[22,30] name[31,34] ([34,35] )[35,36] {[37,38] name[45,48] name[49,50] =[51,52] name[53,54] ;[54,55] }[61,62] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body[0]: VariableDeclaration[6,16] kind="let"
    declarations: VariableDeclarator[10,15]
      id: Identifier[10,11] name="a"
      init: Literal[14,15] value=0 raw="0"
  body[1]: FunctionDeclaration[22,62]
    id: Identifier[31,34] name="foo"
    body: BlockStatement[37,62]
      body: VariableDeclaration[45,55] kind="let"
        declarations: VariableDeclarator[49,54]
          id: Identifier[49,50] name="b"
          init: Identifier[53,54] name="a"
```

## prints {"mode":"beautify"}: code

```
let a = 0;
function foo() {
  let b = a;
}
```

## prints {"mode":"minify"}: code

```
let a=0;function foo(){let b=a}
```

## prints {"mode":"copy"}: code

```

					let a = 0;
					function foo() {
						let b = a;
					}
				
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [10,11] <- 10#1 53#2
    foo [31,34]
    #2 function FunctionDeclaration@22
      arguments
      b [49,50] <- 49#2
```
