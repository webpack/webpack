## tokenizes: tokens

```
function[5,13] name[14,19] ([19,20] )[20,21] {[22,23] for[29,32] ([33,34] name[34,35] in[36,38] name[39,40] )[40,41] {[42,43] }[44,45] }[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: FunctionDeclaration[5,51]
    id: Identifier[14,19] name="outer"
    body: BlockStatement[22,51]
      body: ForInStatement[29,45]
        left: Identifier[34,35] name="x"
        right: Identifier[39,40] name="y"
        body: BlockStatement[42,45]
```

## prints {"mode":"beautify"}: code

```
function outer() {
  for (x in y) {}
}
```

## prints {"mode":"minify"}: code

```
function outer(){for(x in y){}}
```

## prints {"mode":"copy"}: code

```

				function outer() {
					for (x in y) { }
				}
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    outer [14,19]
    #2 function FunctionDeclaration@5
      arguments
free: x 34#2, y 39#2
```
