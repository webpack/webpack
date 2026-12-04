## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] new[12,15] import[16,22] .[22,23] name[23,27] ([27,28] string[28,38|29,37]="./foo.js" )[38,39] ;[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: VariableDeclaration[0,40] kind="const"
    declarations: VariableDeclarator[6,39]
      id: Identifier[6,9] name="mod"
      init: NewExpression[12,39]
        callee: MetaProperty[16,27]
          meta: Identifier[16,22] name="import"
          property: Identifier[23,27] name="sync"
        arguments: Literal[28,38] value="./foo.js" raw="\"./foo.js\""
```

## parses: errors

```
warning[23,27]:unsupported-meta-property
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The only valid meta property for import is 'import.meta' (1:23)
```
