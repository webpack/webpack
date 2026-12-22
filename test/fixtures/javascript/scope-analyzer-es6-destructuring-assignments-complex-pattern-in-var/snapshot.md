## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] var[25,28] {[29,30] name[37,46] ,[46,47] name[54,57] :[57,58] [[59,60] name[61,62] ,[62,63] name[64,65] ,[65,66] name[67,68] ,[68,69] name[70,71] ,[71,72] name[73,74] ][75,76] ,[76,77] name[84,89] :[89,90] {[91,92] name[100,105] }[112,113] }[119,120] =[121,122] name[123,129] ;[129,130] }[135,136] ([136,137] )[137,138] )[138,139] ;[139,140] end=144
```

## parses: tree

```
Program[0,144] sourceType="module"
  body: ExpressionStatement[5,140]
    expression: CallExpression[6,138]
      callee: FunctionExpression[6,136]
        body: BlockStatement[18,136]
          body: VariableDeclaration[25,130] kind="var"
            declarations: VariableDeclarator[29,129]
              id: ObjectPattern[29,120]
                properties[0]: Property[37,46] shorthand kind="init"
                  key: Identifier[37,46] name="shorthand"
                  value: Identifier[37,46] name="shorthand"
                properties[1]: Property[54,76] kind="init"
                  key: Identifier[54,57] name="key"
                  value: ArrayPattern[59,76]
                    elements[0]: Identifier[61,62] name="a"
                    elements[1]: Identifier[64,65] name="b"
                    elements[2]: Identifier[67,68] name="c"
                    elements[3]: Identifier[70,71] name="d"
                    elements[4]: Identifier[73,74] name="e"
                properties[2]: Property[84,113] kind="init"
                  key: Identifier[84,89] name="hello"
                  value: ObjectPattern[91,113]
                    properties: Property[100,105] shorthand kind="init"
                      key: Identifier[100,105] name="world"
                      value: Identifier[100,105] name="world"
              init: Identifier[123,129] name="object"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var { shorthand, key: [a, b, c, d, e], hello: { world } } = object;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var{shorthand,key:[a,b,c,d,e],hello:{world}}=object})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					var {
						shorthand,
						key: [ a, b, c, d, e ],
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
      a [61,62] <- 61#2
      b [64,65] <- 64#2
      c [67,68] <- 67#2
      d [70,71] <- 70#2
      e [73,74] <- 73#2
      world [100,105] <- 100#2
free: object 123#2
shorthands: 37 100
```
