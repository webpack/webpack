## tokenizes: tokens

```
name[5,8] name[9,10] ;[10,11] function[16,24] name[25,28] ([28,29] )[29,30] {[31,32] return[38,44] name[45,48] ([48,49] name[49,50] )[50,51] ;[51,52] }[57,58] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body[0]: VariableDeclaration[5,11] kind="let"
    declarations: VariableDeclarator[9,10]
      id: Identifier[9,10] name="a"
  body[1]: FunctionDeclaration[16,58]
    id: Identifier[25,28] name="foo"
    body: BlockStatement[31,58]
      body: ReturnStatement[38,52]
        argument: CallExpression[45,51]
          callee: Identifier[45,48] name="bar"
          arguments: Identifier[49,50] name="a"
```

## prints {"mode":"beautify"}: code

```
let a;
function foo() {
  return bar(a);
}
```

## prints {"mode":"minify"}: code

```
let a;function foo(){return bar(a)}
```

## prints {"mode":"copy"}: code

```

				let a;
				function foo() {
					return bar(a);
				}
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [9,10] <- 49#2
    foo [25,28]
    #2 function FunctionDeclaration@16
      arguments
free: bar 45#2
```
