## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] {[16,17] name[24,33] ,[33,34] name[41,44] :[44,45] name[46,51] ,[51,52] name[59,64] :[64,65] {[66,67] name[75,80] }[87,88] }[94,95] )[95,96] {[97,98] }[103,104] ([104,105] name[105,111] )[111,112] )[112,113] ;[113,114] end=118
```

## parses: tree

```
Program[0,118] sourceType="module"
  body: ExpressionStatement[5,114]
    expression: CallExpression[6,112]
      callee: FunctionExpression[6,104]
        params: ObjectPattern[16,95]
          properties[0]: Property[24,33] shorthand kind="init"
            key: Identifier[24,33] name="shorthand"
            value: Identifier[24,33] name="shorthand"
          properties[1]: Property[41,51] kind="init"
            key: Identifier[41,44] name="key"
            value: Identifier[46,51] name="value"
          properties[2]: Property[59,88] kind="init"
            key: Identifier[59,64] name="hello"
            value: ObjectPattern[66,88]
              properties: Property[75,80] shorthand kind="init"
                key: Identifier[75,80] name="world"
                value: Identifier[75,80] name="world"
        body: BlockStatement[97,104]
      arguments: Identifier[105,111] name="object"
```

## prints {"mode":"beautify"}: code

```
(function ({ shorthand, key: value, hello: { world } }) {})(object);
```

## prints {"mode":"minify"}: code

```
(function({shorthand,key:value,hello:{world}}){})(object);
```

## prints {"mode":"copy"}: code

```

				(function ({
						shorthand,
						key: value,
						hello: {
							world
						}
					}) {
				}(object));
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
      shorthand [24,33]
      value [46,51]
      world [75,80]
free: object 105#1
shorthands: 24 75
```
