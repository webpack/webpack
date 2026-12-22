## tokenizes: tokens

```
function[5,13] name[14,19] ([19,20] )[20,21] {[22,23] function[29,37] name[38,43] ([43,44] )[44,45] {[46,47] for[54,57] ([58,59] name[59,60] in[61,63] name[64,65] )[65,66] {[67,68] }[69,70] }[76,77] var[83,86] name[87,88] ;[88,89] }[94,95] end=99
```

## parses: tree

```
Program[0,99] sourceType="module"
  body: FunctionDeclaration[5,95]
    id: Identifier[14,19] name="outer"
    body: BlockStatement[22,95]
      body[0]: FunctionDeclaration[29,77]
        id: Identifier[38,43] name="inner"
        body: BlockStatement[46,77]
          body: ForInStatement[54,70]
            left: Identifier[59,60] name="x"
            right: Identifier[64,65] name="y"
            body: BlockStatement[67,70]
      body[1]: VariableDeclaration[83,89] kind="var"
        declarations: VariableDeclarator[87,88]
          id: Identifier[87,88] name="x"
```

## prints {"mode":"beautify"}: code

```
function outer() {
  function inner() {
    for (x in y) {}
  }
  var x;
}
```

## prints {"mode":"minify"}: code

```
function outer(){function inner(){for(x in y){}}var x}
```

## prints {"mode":"copy"}: code

```

				function outer() {
					function inner() {
						for (x in y) { }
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
      x [87,88] <- 59#3
      #3 function FunctionDeclaration@29
        arguments
free: y 64#3
```
