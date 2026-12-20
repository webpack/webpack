## tokenizes: tokens

```
var[0,3] {[4,5] name[5,13] :[13,14] name[15,23] =[24,25] name[26,38] }[38,39] =[40,41] name[42,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: VariableDeclaration[0,45] kind="var"
    declarations: VariableDeclarator[4,45]
      id: ObjectPattern[4,39]
        properties: Property[5,38] kind="init"
          key: Identifier[5,13] name="propName"
          value: AssignmentPattern[15,38]
            left: Identifier[15,23] name="localVar"
            right: Identifier[26,38] name="defaultValue"
      init: Identifier[42,45] name="obj"
```

## prints {"mode":"beautify"}: code

```
var { propName: localVar = defaultValue } = obj;
```

## prints {"mode":"minify"}: code

```
var{propName:localVar=defaultValue}=obj;
```

## prints {"mode":"copy"}: code

```
var {propName: localVar = defaultValue} = obj
```
