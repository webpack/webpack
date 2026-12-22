## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] var[25,28] {[29,30] name[37,46] ,[46,47] name[54,57] :[57,58] name[59,64] ,[64,65] name[72,77] :[77,78] {[79,80] name[88,93] }[100,101] }[107,108] =[109,110] name[111,117] ;[117,118] }[123,124] ([124,125] )[125,126] )[126,127] ;[127,128] end=132
```

## parses: tree

```
Program[0,132] sourceType="module"
  body: ExpressionStatement[5,128]
    expression: CallExpression[6,126]
      callee: FunctionExpression[6,124]
        body: BlockStatement[18,124]
          body: VariableDeclaration[25,118] kind="var"
            declarations: VariableDeclarator[29,117]
              id: ObjectPattern[29,108]
                properties[0]: Property[37,46] shorthand kind="init"
                  key: Identifier[37,46] name="shorthand"
                  value: Identifier[37,46] name="shorthand"
                properties[1]: Property[54,64] kind="init"
                  key: Identifier[54,57] name="key"
                  value: Identifier[59,64] name="value"
                properties[2]: Property[72,101] kind="init"
                  key: Identifier[72,77] name="hello"
                  value: ObjectPattern[79,101]
                    properties: Property[88,93] shorthand kind="init"
                      key: Identifier[88,93] name="world"
                      value: Identifier[88,93] name="world"
              init: Identifier[111,117] name="object"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var { shorthand, key: value, hello: { world } } = object;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var{shorthand,key:value,hello:{world}}=object})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					var {
						shorthand,
						key: value,
						hello: {
							world
						}
					} = object;
				}());
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
      shorthand [37,46] <- 37#2
      value [59,64] <- 59#2
      world [88,93] <- 88#2
free: object 111#2
shorthands: 37 88
```
