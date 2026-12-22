## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] ([25,26] {[26,27] name[34,43] ,[43,44] name[51,54] :[54,55] [[56,57] name[58,59] ,[59,60] name[61,62] ,[62,63] name[64,65] ,[65,66] name[67,68] ,[68,69] name[70,71] ][72,73] ,[73,74] name[81,86] :[86,87] {[88,89] name[97,102] }[109,110] }[116,117] =[118,119] name[120,126] )[126,127] ;[127,128] }[133,134] ([134,135] )[135,136] )[136,137] ;[137,138] end=142
```

## parses: tree

```
Program[0,142] sourceType="module"
  body: ExpressionStatement[5,138]
    expression: CallExpression[6,136]
      callee: FunctionExpression[6,134]
        body: BlockStatement[18,134]
          body: ExpressionStatement[25,128]
            expression: AssignmentExpression[26,126] operator="="
              left: ObjectPattern[26,117]
                properties[0]: Property[34,43] shorthand kind="init"
                  key: Identifier[34,43] name="shorthand"
                  value: Identifier[34,43] name="shorthand"
                properties[1]: Property[51,73] kind="init"
                  key: Identifier[51,54] name="key"
                  value: ArrayPattern[56,73]
                    elements[0]: Identifier[58,59] name="a"
                    elements[1]: Identifier[61,62] name="b"
                    elements[2]: Identifier[64,65] name="c"
                    elements[3]: Identifier[67,68] name="d"
                    elements[4]: Identifier[70,71] name="e"
                properties[2]: Property[81,110] kind="init"
                  key: Identifier[81,86] name="hello"
                  value: ObjectPattern[88,110]
                    properties: Property[97,102] shorthand kind="init"
                      key: Identifier[97,102] name="world"
                      value: Identifier[97,102] name="world"
              right: Identifier[120,126] name="object"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    ({ shorthand, key: [a, b, c, d, e], hello: { world } } = object);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){({shorthand,key:[a,b,c,d,e],hello:{world}}=object)})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					({
						shorthand,
						key: [ a, b, c, d, e ],
						hello: {
							world
						}
					} = object);
				}());
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
free: shorthand 34#2, a 58#2, b 61#2, c 64#2, d 67#2, e 70#2, world 97#2, object 120#2
shorthands: 34 97
```
