## tokenizes: tokens

```
function[5,13] name[14,17] ([17,18] ...[18,21] name[21,24] )[24,25] {[26,27] return[33,39] name[40,43] ;[43,44] }[49,50] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: FunctionDeclaration[5,50]
    id: Identifier[14,17] name="foo"
    params: RestElement[18,24]
      argument: Identifier[21,24] name="bar"
    body: BlockStatement[26,50]
      body: ReturnStatement[33,44]
        argument: Identifier[40,43] name="bar"
```

## prints {"mode":"beautify"}: code

```
function foo(...bar) {
  return bar;
}
```

## prints {"mode":"minify"}: code

```
function foo(...bar){return bar}
```

## prints {"mode":"copy"}: code

```

				function foo(...bar) {
					return bar;
				}
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    foo [14,17]
    #2 function FunctionDeclaration@5
      arguments
      bar [21,24] <- 40#2
```
