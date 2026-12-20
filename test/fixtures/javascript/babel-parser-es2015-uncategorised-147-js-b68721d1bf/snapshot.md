## tokenizes: tokens

```
var[0,3] {[4,5] [[5,6] name[6,7] ][7,8] :[8,9] name[10,11] }[11,12] =[13,14] {[15,16] name[16,17] }[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: VariableDeclaration[0,18] kind="var"
    declarations: VariableDeclarator[4,18]
      id: ObjectPattern[4,12]
        properties: Property[5,11] computed kind="init"
          key: Identifier[6,7] name="x"
          value: Identifier[10,11] name="y"
      init: ObjectExpression[15,18]
        properties: Property[16,17] shorthand kind="init"
          key: Identifier[16,17] name="y"
          value: Identifier[16,17] name="y"
```

## prints {"mode":"beautify"}: code

```
var { [x]: y } = { y: y };
```

## prints {"mode":"minify"}: code

```
var{[x]:y}={y:y};
```

## prints {"mode":"copy"}: code

```
var {[x]: y} = {y}
```
