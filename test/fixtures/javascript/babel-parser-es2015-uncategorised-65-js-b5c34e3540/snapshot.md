## tokenizes: tokens

```
name[0,3] {[4,5] name[5,6] }[6,7] =[8,9] {[10,11] }[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: VariableDeclaration[0,12] kind="let"
    declarations: VariableDeclarator[4,12]
      id: ObjectPattern[4,7]
        properties: Property[5,6] shorthand kind="init"
          key: Identifier[5,6] name="a"
          value: Identifier[5,6] name="a"
      init: ObjectExpression[10,12]
```

## prints {"mode":"beautify"}: code

```
let { a } = {};
```

## prints {"mode":"minify"}: code

```
let{a}={};
```

## prints {"mode":"copy"}: code

```
let {a} = {}
```
