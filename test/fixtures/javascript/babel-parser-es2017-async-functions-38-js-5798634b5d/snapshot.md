## tokenizes: tokens

```
const[0,5] {[6,7] name[8,13] :[13,14] name[15,18] }[19,20] =[21,22] name[23,26] ;[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: VariableDeclaration[0,27] kind="const"
    declarations: VariableDeclarator[6,26]
      id: ObjectPattern[6,20]
        properties: Property[8,18] kind="init"
          key: Identifier[8,13] name="async"
          value: Identifier[15,18] name="foo"
      init: Identifier[23,26] name="bar"
```

## prints {"mode":"beautify"}: code

```
const { async: foo } = bar;
```

## prints {"mode":"minify"}: code

```
const{async:foo}=bar;
```

## prints {"mode":"copy"}: code

```
const { async: foo } = bar;

```
