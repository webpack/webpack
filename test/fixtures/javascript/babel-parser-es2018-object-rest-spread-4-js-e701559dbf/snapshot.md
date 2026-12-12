## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] {[8,9] ...[9,12] name[12,13] }[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,5] name="z"
      init: ObjectExpression[8,14]
        properties: SpreadElement[9,13]
          argument: Identifier[12,13] name="x"
```

## prints {"mode":"beautify"}: code

```
let z = { ...x };
```

## prints {"mode":"minify"}: code

```
let z={...x};
```

## prints {"mode":"copy"}: code

```
let z = {...x}
```
