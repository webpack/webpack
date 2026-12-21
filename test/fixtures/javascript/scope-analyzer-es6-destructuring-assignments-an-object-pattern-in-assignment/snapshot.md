## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] ([25,26] {[26,27] name[34,43] ,[43,44] name[51,54] :[54,55] name[56,61] ,[61,62] name[69,74] :[74,75] {[76,77] name[85,90] }[97,98] }[104,105] =[106,107] name[108,114] )[114,115] ;[115,116] }[121,122] ([122,123] )[123,124] )[124,125] ;[125,126] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body: ExpressionStatement[5,126]
    expression: CallExpression[6,124]
      callee: FunctionExpression[6,122]
        body: BlockStatement[18,122]
          body: ExpressionStatement[25,116]
            expression: AssignmentExpression[26,114] operator="="
              left: ObjectPattern[26,105]
                properties[0]: Property[34,43] shorthand kind="init"
                  key: Identifier[34,43] name="shorthand"
                  value: Identifier[34,43] name="shorthand"
                properties[1]: Property[51,61] kind="init"
                  key: Identifier[51,54] name="key"
                  value: Identifier[56,61] name="value"
                properties[2]: Property[69,98] kind="init"
                  key: Identifier[69,74] name="hello"
                  value: ObjectPattern[76,98]
                    properties: Property[85,90] shorthand kind="init"
                      key: Identifier[85,90] name="world"
                      value: Identifier[85,90] name="world"
              right: Identifier[108,114] name="object"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    ({ shorthand, key: value, hello: { world } } = object);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){({shorthand,key:value,hello:{world}}=object)})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					({
						shorthand,
						key: value,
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
free: shorthand 34#2, value 56#2, world 85#2, object 108#2
shorthands: 34 85
```
