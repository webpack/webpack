## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] import[10,16] .[16,17] name[17,21] ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: VariableDeclaration[0,22] kind="const"
    declarations: VariableDeclarator[6,21]
      id: Identifier[6,7] name="y"
      init: MetaProperty[10,21]
        meta: Identifier[10,16] name="import"
        property: Identifier[17,21] name="meta"
```

## prints {"mode":"beautify"}: code

```
const y = import.meta;
```

## prints {"mode":"minify"}: code

```
const y=import.meta;
```

## parses {"entry":"parse","options":{"sourceType":"module","importPhases":true}}: estree

```
Program[0,22](body=[VariableDeclaration[0,22](declarations=[VariableDeclarator[6,21](id=Identifier[6,7](name="y") init=MetaProperty[10,21](meta=Identifier[10,16](name="import") property=Identifier[17,21](name="meta")))] kind="const")] sourceType="module")
```

## parses {"entry":"parse","options":{"sourceType":"script","importPhases":true}}: estree

```
throws: Cannot use 'import.meta' outside a module (1:10)
```

## parses {"entry":"parse","options":{"sourceType":"module","importPhases":false}}: estree

```
Program[0,22](body=[VariableDeclaration[0,22](declarations=[VariableDeclarator[6,21](id=Identifier[6,7](name="y") init=MetaProperty[10,21](meta=Identifier[10,16](name="import") property=Identifier[17,21](name="meta")))] kind="const")] sourceType="module")
```
