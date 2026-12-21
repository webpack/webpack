## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] var[25,28] name[29,30] =[31,32] num[33,35] ;[35,36] comment[37,43|39,43|37,39]// name[49,50] ;[50,51] comment[53,59|55,59|53,55]// {[65,66] name[73,74] ;[74,75] comment[77,83|79,83|77,79]// {[90,91] name[99,100] ;[100,101] comment[103,109|105,109|103,105]// name[117,120] name[121,122] =[123,124] num[125,127] ;[127,128] comment[130,136|132,136|130,132]// name[144,145] ;[145,146] comment[148,154|150,154|148,150]// }[161,162] name[169,172] name[173,174] =[175,176] num[177,179] ;[179,180] comment[182,188|184,188|182,184]// name[195,196] ;[196,197] comment[199,205|201,205|199,201]// }[211,212] name[218,219] ;[219,220] comment[222,228|224,228|222,224]// }[233,234] ([234,235] )[235,236] )[236,237] ;[237,238] end=242
```

## parses: tree

```
Program[0,242] sourceType="module"
  body: ExpressionStatement[5,238]
    expression: CallExpression[6,236]
      callee: FunctionExpression[6,234]
        body: BlockStatement[18,234]
          body[0]: VariableDeclaration[25,36] kind="var"
            declarations: VariableDeclarator[29,35]
              id: Identifier[29,30] name="i"
              init: Literal[33,35] value=42 raw="42"
          body[1]: ExpressionStatement[49,51]
            expression: Identifier[49,50] name="i"
          body[2]: BlockStatement[65,212]
            body[0]: ExpressionStatement[73,75]
              expression: Identifier[73,74] name="i"
            body[1]: BlockStatement[90,162]
              body[0]: ExpressionStatement[99,101]
                expression: Identifier[99,100] name="i"
              body[1]: VariableDeclaration[117,128] kind="let"
                declarations: VariableDeclarator[121,127]
                  id: Identifier[121,122] name="i"
                  init: Literal[125,127] value=20 raw="20"
              body[2]: ExpressionStatement[144,146]
                expression: Identifier[144,145] name="i"
            body[2]: VariableDeclaration[169,180] kind="let"
              declarations: VariableDeclarator[173,179]
                id: Identifier[173,174] name="i"
                init: Literal[177,179] value=30 raw="30"
            body[3]: ExpressionStatement[195,197]
              expression: Identifier[195,196] name="i"
          body[3]: ExpressionStatement[218,220]
            expression: Identifier[218,219] name="i"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var i = 42;
    i;
    {
      i;
      {
        i;
        let i = 20;
        i;
      }
      let i = 30;
      i;
    }
    i;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var i=42;i;{i;{i;let i=20;i}let i=30;i}i})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					var i = 42; // (1)
					i;  // (1)
					{
						i;  // (3)
						{
							i;  // (2)
							let i = 20;  // (2)
							i;  // (2)
						}
						let i = 30;  // (3)
						i;  // (3)
					}
					i;  // (1)
				}());
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
      i [29,30] <- 29#2 49#2 218#2
      #3 block BlockStatement@65
        i [173,174] <- 73#3 173#3 195#3
        #4 block BlockStatement@90
          i [121,122] <- 99#4 121#4 144#4
```
