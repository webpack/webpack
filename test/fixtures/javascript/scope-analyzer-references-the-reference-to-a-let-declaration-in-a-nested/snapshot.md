## tokenizes: tokens

```
function[6,14] name[15,18] ([18,19] )[19,20] {[21,22] name[29,32] name[33,34] =[35,36] num[37,38] ;[38,39] function[46,54] name[55,58] ([58,59] )[59,60] {[61,62] name[70,73] name[74,75] =[76,77] name[78,79] ;[79,80] }[87,88] }[94,95] end=100
```

## parses: tree

```
Program[0,100] sourceType="module"
  body: FunctionDeclaration[6,95]
    id: Identifier[15,18] name="foo"
    body: BlockStatement[21,95]
      body[0]: VariableDeclaration[29,39] kind="let"
        declarations: VariableDeclarator[33,38]
          id: Identifier[33,34] name="a"
          init: Literal[37,38] value=0 raw="0"
      body[1]: FunctionDeclaration[46,88]
        id: Identifier[55,58] name="bar"
        body: BlockStatement[61,88]
          body: VariableDeclaration[70,80] kind="let"
            declarations: VariableDeclarator[74,79]
              id: Identifier[74,75] name="b"
              init: Identifier[78,79] name="a"
```

## prints {"mode":"beautify"}: code

```
function foo() {
  let a = 0;
  function bar() {
    let b = a;
  }
}
```

## prints {"mode":"minify"}: code

```
function foo(){let a=0;function bar(){let b=a}}
```

## prints {"mode":"copy"}: code

```

					function foo() {
						let a = 0;
						function bar() {
							let b = a;
						}
					}
				
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    foo [15,18]
    #2 function FunctionDeclaration@6
      arguments
      a [33,34] <- 33#2 78#3
      bar [55,58]
      #3 function FunctionDeclaration@46
        arguments
        b [74,75] <- 74#3
```
