## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] var[25,28] name[29,38] =[39,40] num[41,43] ;[43,44] ([50,51] class[51,56] {[57,58] [[65,66] name[66,75] ][75,76] ([76,77] )[77,78] {[79,80] }[87,88] [[96,97] name[97,106] +/-[107,108] num[109,111] ][111,112] ([112,113] )[113,114] {[115,116] }[123,124] }[130,131] )[131,132] ;[132,133] }[138,139] ([139,140] )[140,141] )[141,142] ;[142,143] end=147
```

## parses: tree

```
Program[0,147] sourceType="module"
  body: ExpressionStatement[5,143]
    expression: CallExpression[6,141]
      callee: FunctionExpression[6,139]
        body: BlockStatement[18,139]
          body[0]: VariableDeclaration[25,44] kind="var"
            declarations: VariableDeclarator[29,43]
              id: Identifier[29,38] name="yuyushiki"
              init: Literal[41,43] value=42 raw="42"
          body[1]: ExpressionStatement[50,133]
            expression: ClassExpression[51,131]
              body: ClassBody[57,131]
                body[0]: MethodDefinition[65,88] computed kind="method"
                  key: Identifier[66,75] name="yuyushiki"
                  value: FunctionExpression[76,88]
                    body: BlockStatement[79,88]
                body[1]: MethodDefinition[96,124] computed kind="method"
                  key: BinaryExpression[97,111] operator="+"
                    left: Identifier[97,106] name="yuyushiki"
                    right: Literal[109,111] value=40 raw="40"
                  value: FunctionExpression[112,124]
                    body: BlockStatement[115,124]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var yuyushiki = 42;
    (
      class {
        [yuyushiki]() {}
        [yuyushiki + 40]() {}
      }
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var yuyushiki=42;(class{[yuyushiki](){}[yuyushiki+40](){}})})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					var yuyushiki = 42;
					(class {
						[yuyushiki]() {
						}

						[yuyushiki + 40]() {
						}
					});
				}());
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
      yuyushiki [29,38] <- 29#2 66#3 97#3
      #3 class ClassExpression@51
        #4 function FunctionExpression@76
          arguments
        #5 function FunctionExpression@112
          arguments
```
