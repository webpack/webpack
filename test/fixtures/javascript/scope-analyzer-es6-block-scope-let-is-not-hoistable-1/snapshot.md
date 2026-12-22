## tokenizes: tokens

```
var[5,8] name[9,10] =[11,12] num[13,15] ;[15,16] ([17,18] num[18,19] )[19,20] {[25,26] name[32,33] ;[33,34] comment[36,69|38,69|36,38]// name[75,78] name[79,80] =[81,82] num[83,85] ;[85,86] comment[88,94|90,94|88,90]// name[100,101] ;[101,102] comment[104,110|106,110|104,106]// }[115,116] end=120
```

## parses: tree

```
Program[0,120] sourceType="module"
  body[0]: VariableDeclaration[5,16] kind="var"
    declarations: VariableDeclarator[9,15]
      id: Identifier[9,10] name="i"
      init: Literal[13,15] value=42 raw="42"
  body[1]: ExpressionStatement[17,20]
    expression: Literal[18,19] value=1 raw="1"
  body[2]: BlockStatement[25,116]
    body[0]: ExpressionStatement[32,34]
      expression: Identifier[32,33] name="i"
    body[1]: VariableDeclaration[75,86] kind="let"
      declarations: VariableDeclarator[79,85]
        id: Identifier[79,80] name="i"
        init: Literal[83,85] value=20 raw="20"
    body[2]: ExpressionStatement[100,102]
      expression: Identifier[100,101] name="i"
```

## prints {"mode":"beautify"}: code

```
var i = 42;
1;
{
  i;
  let i = 20;
  i;
}
```

## prints {"mode":"minify"}: code

```
var i=42;1;{i;let i=20;i}
```

## prints {"mode":"copy"}: code

```

				var i = 42; (1)
				{
					i;  // (2) ReferenceError at runtime.
					let i = 20;  // (2)
					i;  // (2)
				}
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    i [9,10] <- 9#1
    #2 block BlockStatement@25
      i [79,80] <- 32#2 79#2 100#2
```
