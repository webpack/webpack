## tokenizes: tokens

```
comment[0,77|2,75|0,2]/* const[79,84] name[85,88] =[89,90] import[91,97] .[97,98] name[98,102] ([102,103] string[103,113|104,112]="./foo.js" )[113,114] ;[114,115] end=116
```

## parses: tree

```
Program[0,116] sourceType="module"
  body: VariableDeclaration[79,115] kind="const"
    declarations: VariableDeclarator[85,114]
      id: Identifier[85,88] name="mod"
      init: CallExpression[91,114]
        callee: MetaProperty[91,102]
          meta: Identifier[91,97] name="import"
          property: Identifier[98,102] name="sync"
        arguments: Literal[103,113] value="./foo.js" raw="\"./foo.js\""
```

## parses: errors

```
warning[98,102]:unsupported-meta-property
```

## prints {"mode":"beautify"}: code

```
throws: The only valid meta property for import is 'import.meta' (5:19)
```
