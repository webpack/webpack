## tokenizes: tokens

```
var[0,3] [[4,5] ...[5,8] {[8,9] name[9,15] }[15,16] ][16,17] =[18,19] [[20,21] num[22,23] ,[23,24] num[25,26] ,[26,27] num[28,29] ][29,30] ;[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: VariableDeclaration[0,31] kind="var"
    declarations: VariableDeclarator[4,30]
      id: ArrayPattern[4,17]
        elements: RestElement[5,16]
          argument: ObjectPattern[8,16]
            properties: Property[9,15] shorthand kind="init"
              key: Identifier[9,15] name="length"
              value: Identifier[9,15] name="length"
      init: ArrayExpression[20,30]
        elements[0]: Literal[22,23] value=1 raw="1"
        elements[1]: Literal[25,26] value=2 raw="2"
        elements[2]: Literal[28,29] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
var [...{ length }] = [1, 2, 3];
```

## prints {"mode":"minify"}: code

```
var[...{length}]=[1,2,3];
```

## prints {"mode":"copy"}: code

```
var [...{length}] = [ 1, 2, 3];

```
