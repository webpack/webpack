## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] {[16,17] name[24,33] ,[33,34] name[41,44] :[44,45] [[46,47] name[48,49] ,[49,50] name[51,52] ,[52,53] name[54,55] ,[55,56] name[57,58] ,[58,59] name[60,61] ][62,63] ,[63,64] name[71,76] :[76,77] {[78,79] name[87,92] }[99,100] }[106,107] )[107,108] {[109,110] }[115,116] ([116,117] name[117,123] )[123,124] )[124,125] ;[125,126] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body: ExpressionStatement[5,126]
    expression: CallExpression[6,124]
      callee: FunctionExpression[6,116]
        params: ObjectPattern[16,107]
          properties[0]: Property[24,33] shorthand kind="init"
            key: Identifier[24,33] name="shorthand"
            value: Identifier[24,33] name="shorthand"
          properties[1]: Property[41,63] kind="init"
            key: Identifier[41,44] name="key"
            value: ArrayPattern[46,63]
              elements[0]: Identifier[48,49] name="a"
              elements[1]: Identifier[51,52] name="b"
              elements[2]: Identifier[54,55] name="c"
              elements[3]: Identifier[57,58] name="d"
              elements[4]: Identifier[60,61] name="e"
          properties[2]: Property[71,100] kind="init"
            key: Identifier[71,76] name="hello"
            value: ObjectPattern[78,100]
              properties: Property[87,92] shorthand kind="init"
                key: Identifier[87,92] name="world"
                value: Identifier[87,92] name="world"
        body: BlockStatement[109,116]
      arguments: Identifier[117,123] name="object"
```

## prints {"mode":"beautify"}: code

```
(function ({ shorthand, key: [a, b, c, d, e], hello: { world } }) {})(object);
```

## prints {"mode":"minify"}: code

```
(function({shorthand,key:[a,b,c,d,e],hello:{world}}){})(object);
```

## prints {"mode":"copy"}: code

```

				(function ({
						shorthand,
						key: [ a, b, c, d, e ],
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
      a [48,49]
      b [51,52]
      c [54,55]
      d [57,58]
      e [60,61]
      world [87,92]
free: object 117#1
shorthands: 24 87
```
