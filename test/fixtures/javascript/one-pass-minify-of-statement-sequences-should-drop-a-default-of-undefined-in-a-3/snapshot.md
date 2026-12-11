## tokenizes: tokens

```
var[0,3] [[3,4] name[4,5] =[5,6] comment[6,14|8,12|6,8]/* void[14,18] num[19,20] ][20,21] =[21,22] [[22,23] ][23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: VariableDeclaration[0,24] kind="var"
    declarations: VariableDeclarator[3,24]
      id: ArrayPattern[3,21]
        elements: AssignmentPattern[4,20]
          left: Identifier[4,5] name="x"
          right: UnaryExpression[14,20] prefix operator="void"
            argument: Literal[19,20] value=0 raw="0"
      init: ArrayExpression[22,24]
```

## prints {"mode":"beautify"}: code

```
var [x = void 0] = [];
```

## prints {"mode":"minify"}: code

```
var[x=void 0]=[];
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var[x=/*! c */void 0]=[];
```

## prints {"mode":"copy"}: code

```
var[x=/*! c */void 0]=[]
```
