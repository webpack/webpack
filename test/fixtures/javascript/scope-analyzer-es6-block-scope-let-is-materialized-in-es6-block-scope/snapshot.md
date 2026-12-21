## tokenizes: tokens

```
{[5,6] name[12,15] name[16,17] =[18,19] num[20,22] ;[22,23] name[29,30] ;[30,31] }[36,37] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: BlockStatement[5,37]
    body[0]: VariableDeclaration[12,23] kind="let"
      declarations: VariableDeclarator[16,22]
        id: Identifier[16,17] name="i"
        init: Literal[20,22] value=20 raw="20"
    body[1]: ExpressionStatement[29,31]
      expression: Identifier[29,30] name="i"
```

## prints {"mode":"beautify"}: code

```
{
  let i = 20;
  i;
}
```

## prints {"mode":"minify"}: code

```
{let i=20;i}
```

## prints {"mode":"copy"}: code

```

				{
					let i = 20;
					i;
				}
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 block BlockStatement@5
      i [16,17] <- 16#2 29#2
```
