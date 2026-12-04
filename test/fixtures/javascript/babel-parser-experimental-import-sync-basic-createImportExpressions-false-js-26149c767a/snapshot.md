## tokenizes: tokens

```
comment[0,59|2,59|0,2]// comment[60,129|62,129|60,62]// comment[130,192|132,192|130,132]// const[193,198] name[199,202] =[203,204] import[205,211] .[211,212] name[212,216] ([216,217] string[217,227|218,226]="./foo.js" )[227,228] ;[228,229] end=230
```

## parses: tree

```
Program[0,230] sourceType="module"
  body: VariableDeclaration[193,229] kind="const"
    declarations: VariableDeclarator[199,228]
      id: Identifier[199,202] name="mod"
      init: CallExpression[205,228]
        callee: MetaProperty[205,216]
          meta: Identifier[205,211] name="import"
          property: Identifier[212,216] name="sync"
        arguments: Literal[217,227] value="./foo.js" raw="\"./foo.js\""
```

## parses: errors

```
warning[212,216]:unsupported-meta-property
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The only valid meta property for import is 'import.meta' (4:19)
```
