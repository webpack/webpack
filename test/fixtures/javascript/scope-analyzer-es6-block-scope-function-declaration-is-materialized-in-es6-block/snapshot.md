## tokenizes: tokens

```
{[5,6] function[12,20] name[21,25] ([25,26] )[26,27] {[28,29] }[35,36] name[42,46] ([46,47] )[47,48] ;[48,49] }[54,55] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: BlockStatement[5,55]
    body[0]: FunctionDeclaration[12,36]
      id: Identifier[21,25] name="test"
      body: BlockStatement[28,36]
    body[1]: ExpressionStatement[42,49]
      expression: CallExpression[42,48]
        callee: Identifier[42,46] name="test"
```

## prints {"mode":"beautify"}: code

```
{
  function test() {}
  test();
}
```

## prints {"mode":"minify"}: code

```
{function test(){}test()}
```

## prints {"mode":"copy"}: code

```

				{
					function test() {
					}
					test();
				}
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 block BlockStatement@5
      test [21,25] <- 42#2
      #3 function FunctionDeclaration@12
        arguments
```
