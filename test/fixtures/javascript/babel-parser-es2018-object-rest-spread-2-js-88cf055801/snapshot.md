## tokenizes: tokens

```
name[0,3] {[4,5] name[5,6] ,[6,7] ...[8,11] name[11,12] }[12,13] =[14,15] name[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: VariableDeclaration[0,17] kind="let"
    declarations: VariableDeclarator[4,17]
      id: ObjectPattern[4,13]
        properties[0]: Property[5,6] shorthand kind="init"
          key: Identifier[5,6] name="x"
          value: Identifier[5,6] name="x"
        properties[1]: RestElement[8,12]
          argument: Identifier[11,12] name="y"
      init: Identifier[16,17] name="z"
```

## prints {"mode":"beautify"}: code

```
let { x, ...y } = z;
```

## prints {"mode":"minify"}: code

```
let{x,...y}=z;
```

## prints {"mode":"copy"}: code

```
let {x, ...y} = z
```
