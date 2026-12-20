## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] import[10,16] .[16,17] name[17,21] ;[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: VariableDeclaration[0,22] kind="const"
    declarations: VariableDeclarator[6,21]
      id: Identifier[6,7] name="x"
      init: MetaProperty[10,21]
        meta: Identifier[10,16] name="import"
        property: Identifier[17,21] name="meta"
```

## prints {"mode":"beautify"}: code

```
const x = import.meta;
```

## prints {"mode":"minify"}: code

```
const x=import.meta;
```

## prints {"mode":"copy"}: code

```
const x = import.meta;

```
