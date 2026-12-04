## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] import[12,18] .[18,19] name[19,23] ([23,24] string[24,34|25,33]="./foo.js" )[34,35] ;[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: VariableDeclaration[0,36] kind="const"
    declarations: VariableDeclarator[6,35]
      id: Identifier[6,9] name="mod"
      init: CallExpression[12,35]
        callee: MetaProperty[12,23]
          meta: Identifier[12,18] name="import"
          property: Identifier[19,23] name="sync"
        arguments: Literal[24,34] value="./foo.js" raw="\"./foo.js\""
```

## parses: errors

```
warning[19,23]:unsupported-meta-property
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The only valid meta property for import is 'import.meta' (1:19)
```
