## tokenizes: tokens

```
var[0,3] {[4,5] name[5,13] =[14,15] name[16,28] }[28,29] =[30,31] name[32,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: VariableDeclaration[0,35] kind="var"
    declarations: VariableDeclarator[4,35]
      id: ObjectPattern[4,29]
        properties: Property[5,28] shorthand kind="init"
          key: Identifier[5,13] name="propName"
          value: AssignmentPattern[5,28]
            left: Identifier[5,13] name="propName"
            right: Identifier[16,28] name="defaultValue"
      init: Identifier[32,35] name="obj"
```

## prints {"mode":"beautify"}: code

```
var { propName = defaultValue } = obj;
```

## prints {"mode":"minify"}: code

```
var{propName=defaultValue}=obj;
```

## prints {"mode":"copy"}: code

```
var {propName = defaultValue} = obj
```
