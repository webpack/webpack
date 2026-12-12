## tokenizes: tokens

```
var[0,3] {[4,5] name[5,8] }[8,9] =[10,11] name[12,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: ObjectPattern[4,9]
        properties: Property[5,8] shorthand kind="init"
          key: Identifier[5,8] name="get"
          value: Identifier[5,8] name="get"
      init: Identifier[12,15] name="obj"
```

## prints {"mode":"beautify"}: code

```
var { get } = obj;
```

## prints {"mode":"minify"}: code

```
var{get}=obj;
```

## prints {"mode":"copy"}: code

```
var {get} = obj;
```
