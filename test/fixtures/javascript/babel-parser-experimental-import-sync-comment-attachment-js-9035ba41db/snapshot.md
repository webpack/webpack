## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* import[8,14] comment[15,22|17,20|15,17]/* .[23,24] comment[25,32|27,30|25,27]/* name[33,37] comment[38,45|40,43|38,40]/* ([46,47] string[47,59|48,58]="./foo.json" )[59,60] ;[60,61] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: ExpressionStatement[8,61]
    expression: CallExpression[8,60]
      callee: MetaProperty[8,37]
        meta: Identifier[8,14] name="import"
        property: Identifier[33,37] name="sync"
      arguments: Literal[47,59] value="./foo.json" raw="\"./foo.json\""
```

## parses: errors

```
warning[33,37]:unsupported-meta-property
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The only valid meta property for import is 'import.meta' (6:0)
```
