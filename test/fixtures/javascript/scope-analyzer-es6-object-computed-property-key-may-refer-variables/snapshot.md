## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] var[25,28] name[29,38] =[39,40] num[41,43] ;[43,44] ([50,51] {[51,52] [[59,60] name[60,69] ][69,70] ([70,71] )[71,72] {[73,74] }[81,82] ,[82,83] [[91,92] name[92,101] +/-[102,103] num[104,106] ][106,107] ([107,108] )[108,109] {[110,111] }[118,119] }[125,126] )[126,127] }[132,133] ([133,134] )[134,135] )[135,136] ;[136,137] end=141
```

## parses: tree

```
Program[0,141] sourceType="module"
  body: ExpressionStatement[5,137]
    expression: CallExpression[6,135]
      callee: FunctionExpression[6,133]
        body: BlockStatement[18,133]
          body[0]: VariableDeclaration[25,44] kind="var"
            declarations: VariableDeclarator[29,43]
              id: Identifier[29,38] name="yuyushiki"
              init: Literal[41,43] value=42 raw="42"
          body[1]: ExpressionStatement[50,127]
            expression: ObjectExpression[51,126]
              properties[0]: Property[59,82] computed method kind="init"
                key: Identifier[60,69] name="yuyushiki"
                value: FunctionExpression[70,82]
                  body: BlockStatement[73,82]
              properties[1]: Property[91,119] computed method kind="init"
                key: BinaryExpression[92,106] operator="+"
                  left: Identifier[92,101] name="yuyushiki"
                  right: Literal[104,106] value=40 raw="40"
                value: FunctionExpression[107,119]
                  body: BlockStatement[110,119]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var yuyushiki = 42;
    (
      {
        [yuyushiki]() {},
        [yuyushiki + 40]() {}
      }
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var yuyushiki=42;({[yuyushiki](){},[yuyushiki+40](){}})})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					var yuyushiki = 42;
					({
						[yuyushiki]() {
						},

						[yuyushiki + 40]() {
						}
					})
				}());
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
      yuyushiki [29,38] <- 29#2 60#2 92#2
      #3 function FunctionExpression@70
        arguments
      #4 function FunctionExpression@107
        arguments
```
