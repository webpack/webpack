## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] import[13,19] .[19,20] name[20,29]="sync" ([29,30] string[30,40|31,39]="./foo.js" )[40,41] ;[41,42] const[44,49] name[50,54] =[55,56] import[57,63] .[63,64] name[64,73]="sync" ([73,74] string[74,84|75,83]="./foo.js" )[84,85] ;[85,86] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body[0]: VariableDeclaration[0,42] kind="const"
    declarations: VariableDeclarator[6,41]
      id: Identifier[6,10] name="mod1"
      init: CallExpression[13,41]
        callee: MetaProperty[13,29]
          meta: Identifier[13,19] name="import"
          property: Identifier[20,29] name="sync"
        arguments: Literal[30,40] value="./foo.js" raw="\"./foo.js\""
  body[1]: VariableDeclaration[44,86] kind="const"
    declarations: VariableDeclarator[50,85]
      id: Identifier[50,54] name="mod2"
      init: CallExpression[57,85]
        callee: MetaProperty[57,73]
          meta: Identifier[57,63] name="import"
          property: Identifier[64,73] name="sync"
        arguments: Literal[74,84] value="./foo.js" raw="\"./foo.js\""
```

## parses: errors

```
warning[20,29]:unsupported-meta-property warning[13,19]:unsupported-meta-property warning[64,73]:unsupported-meta-property warning[57,63]:unsupported-meta-property
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The only valid meta property for import is 'import.meta' (1:20)
```
