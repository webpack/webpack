## tokenizes: tokens

```
var[0,3] [[3,4] name[4,5] =[5,6] void[6,10] num[11,12] ][12,13] =[13,14] [[14,15] ][15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[3,16]
      id: ArrayPattern[3,13]
        elements: AssignmentPattern[4,12]
          left: Identifier[4,5] name="x"
          right: UnaryExpression[6,12] prefix operator="void"
            argument: Literal[11,12] value=0 raw="0"
      init: ArrayExpression[14,16]
```

## prints {"mode":"beautify"}: code

```
var [x = void 0] = [];
```

## prints {"mode":"minify"}: code

```
var[x=void 0]=[];
```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
var[x=void 0]=[];
```

## prints {"mode":"copy"}: code

```
var[x=void 0]=[]
```
