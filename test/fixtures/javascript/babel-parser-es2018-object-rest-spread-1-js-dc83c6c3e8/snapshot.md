## tokenizes: tokens

```
name[0,3] {[4,5] ...[5,8] name[8,9] }[9,10] =[11,12] name[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,14]
      id: ObjectPattern[4,10]
        properties: RestElement[5,9]
          argument: Identifier[8,9] name="x"
      init: Identifier[13,14] name="z"
```

## prints {"mode":"beautify"}: code

```
let { ...x } = z;
```

## prints {"mode":"minify"}: code

```
let{...x}=z;
```

## prints {"mode":"copy"}: code

```
let {...x} = z
```
