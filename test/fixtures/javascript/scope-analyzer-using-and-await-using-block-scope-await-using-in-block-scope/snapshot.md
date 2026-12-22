## tokenizes: tokens

```
name[5,10] function[11,19] name[20,22] ([22,23] )[23,24] {[25,26] {[32,33] name[40,45] name[46,51] name[52,53] =[54,55] num[56,58] ;[58,59] name[66,67] ;[67,68] }[74,75] }[80,81] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body: FunctionDeclaration[5,81] async
    id: Identifier[20,22] name="fn"
    body: BlockStatement[25,81]
      body: BlockStatement[32,75]
        body[0]: VariableDeclaration[40,59] kind="await using"
          declarations: VariableDeclarator[52,58]
            id: Identifier[52,53] name="i"
            init: Literal[56,58] value=42 raw="42"
        body[1]: ExpressionStatement[66,68]
          expression: Identifier[66,67] name="i"
```

## prints {"mode":"beautify"}: code

```
async function fn() {
  {
    await using i = 42;
    i;
  }
}
```

## prints {"mode":"minify"}: code

```
async function fn(){{await using i=42;i}}
```

## prints {"mode":"copy"}: code

```

				async function fn() {
					{
						await using i = 42;
						i;
					}
				}
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    fn [20,22]
    #2 function FunctionDeclaration@5
      arguments
      #3 block BlockStatement@32
        i [52,53] <- 52#3 66#3
```
