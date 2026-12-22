## tokenizes: tokens

```
class[5,10] name[11,15] {[16,17] name[23,34] ([34,35] )[35,36] {[37,38] comment[45,61|47,61|45,47]// }[67,68] }[73,74] name[79,82] name[83,87] =[88,89] new[90,93] name[94,98] ([98,99] )[99,100] ;[100,101] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body[0]: ClassDeclaration[5,74]
    id: Identifier[11,15] name="Shoe"
    body: ClassBody[16,74]
      body: MethodDefinition[23,68] kind="constructor"
        key: Identifier[23,34] name="constructor"
        value: FunctionExpression[34,68]
          body: BlockStatement[37,68]
  body[1]: VariableDeclaration[79,101] kind="let"
    declarations: VariableDeclarator[83,100]
      id: Identifier[83,87] name="shoe"
      init: NewExpression[90,100]
        callee: Identifier[94,98] name="Shoe"
```

## prints {"mode":"beautify"}: code

```
class Shoe {
  constructor() {}
}
let shoe = new Shoe();
```

## prints {"mode":"minify"}: code

```
class Shoe{constructor(){}}let shoe=new Shoe;
```

## prints {"mode":"copy"}: code

```

				class Shoe {
					constructor() {
						//Shoe.x = true;
					}
				}
				let shoe = new Shoe();
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    Shoe [11,15] <- 94#1
    shoe [83,87] <- 83#1
    #2 class ClassDeclaration@5
      Shoe [11,15]
      #3 function FunctionExpression@34
        arguments
```
