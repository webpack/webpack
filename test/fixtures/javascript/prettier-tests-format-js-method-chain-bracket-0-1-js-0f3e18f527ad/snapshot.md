## tokenizes: tokens

```
const[0,5] name[6,26] =[27,28] name[29,33] .[33,34] name[34,39] .[39,40] name[40,56] ([56,57] )[57,58] .[58,59] name[59,63] .[63,64] name[64,67] ([67,68] string[68,74|69,73]="body" )[74,75] [[75,76] num[76,77] ][77,78] .[78,79] name[79,83] ;[83,84] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body: VariableDeclaration[0,84] kind="const"
    declarations: VariableDeclarator[6,83]
      id: Identifier[6,26] name="thingamabobMetaAlias"
      init: MemberExpression[29,83]
        object: MemberExpression[29,78] computed
          object: CallExpression[29,75]
            callee: MemberExpression[29,67]
              object: MemberExpression[29,63]
                object: CallExpression[29,58]
                  callee: MemberExpression[29,56]
                    object: MemberExpression[29,39]
                      object: Identifier[29,33] name="path"
                      property: Identifier[34,39] name="scope"
                    property: Identifier[40,56] name="getProgramParent"
                property: Identifier[59,63] name="path"
              property: Identifier[64,67] name="get"
            arguments: Literal[68,74] value="body" raw="\"body\""
          property: Literal[76,77] value=0 raw="0"
        property: Identifier[79,83] name="node"
```

## prints {"mode":"beautify"}: code

```
const thingamabobMetaAlias =
  path.scope.getProgramParent().path.get("body")[0].node;
```

## prints {"mode":"minify"}: code

```
const thingamabobMetaAlias=path.scope.getProgramParent().path.get("body")[0].node;
```

## prints {"mode":"copy"}: code

```
const thingamabobMetaAlias =
path.scope.getProgramParent().path.get("body")[0].node;

```
