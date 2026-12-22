## tokenizes: tokens

```
{[5,6] name[12,17] name[18,19] =[20,21] num[22,24] ;[24,25] name[31,32] ;[32,33] }[38,39] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: BlockStatement[5,39]
    body[0]: VariableDeclaration[12,25] kind="using"
      declarations: VariableDeclarator[18,24]
        id: Identifier[18,19] name="i"
        init: Literal[22,24] value=42 raw="42"
    body[1]: ExpressionStatement[31,33]
      expression: Identifier[31,32] name="i"
```

## prints {"mode":"beautify"}: code

```
{
  using i = 42;
  i;
}
```

## prints {"mode":"minify"}: code

```
{using i=42;i}
```

## prints {"mode":"copy"}: code

```

				{
					using i = 42;
					i;
				}
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 block BlockStatement@5
      i [18,19] <- 18#2 31#2
```
