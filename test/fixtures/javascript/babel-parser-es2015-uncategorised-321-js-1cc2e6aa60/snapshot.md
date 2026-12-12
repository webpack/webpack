## tokenizes: tokens

```
name[0,3] {[4,5] name[5,6] }[6,7] =[8,9] name[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: VariableDeclaration[0,11] kind="let"
    declarations: VariableDeclarator[4,11]
      id: ObjectPattern[4,7]
        properties: Property[5,6] shorthand kind="init"
          key: Identifier[5,6] name="x"
          value: Identifier[5,6] name="x"
      init: Identifier[10,11] name="y"
```

## prints {"mode":"beautify"}: code

```
let { x } = y;
```

## prints {"mode":"minify"}: code

```
let{x}=y;
```

## prints {"mode":"copy"}: code

```
let {x} = y
```
