## tokenizes: tokens

```
const[0,5] {[6,7] name[7,8] :[8,9] name[9,10] }[10,11] =[12,13] {[14,15] }[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: VariableDeclaration[0,16] kind="const"
    declarations: VariableDeclarator[6,16]
      id: ObjectPattern[6,11]
        properties: Property[7,10] kind="init"
          key: Identifier[7,8] name="a"
          value: Identifier[9,10] name="b"
      init: ObjectExpression[14,16]
```

## prints {"mode":"beautify"}: code

```
const { a: b } = {};
```

## prints {"mode":"minify"}: code

```
const{a:b}={};
```

## prints {"mode":"copy"}: code

```
const {a:b} = {}
```
