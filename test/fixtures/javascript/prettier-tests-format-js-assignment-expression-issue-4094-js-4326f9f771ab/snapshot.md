## tokenizes: tokens

```
if[0,2] ([3,4] name[4,13] )[13,14] {[15,16] const[19,24] name[25,61] =[62,63] name[64,70] .[70,71] name[71,77] ([77,78] name[78,82] .[82,83] name[83,85] .[85,86] name[86,91] )[91,92] .[92,93] name[93,99] }[100,101] end=102
```

## parses: tree

```
Program[0,102] sourceType="module"
  body: IfStatement[0,101]
    test: Identifier[4,13] name="something"
    consequent: BlockStatement[15,101]
      body: VariableDeclaration[19,99] kind="const"
        declarations: VariableDeclarator[25,99]
          id: Identifier[25,61] name="otherBrandsWithThisAdjacencyCount123"
          init: MemberExpression[64,99]
            object: CallExpression[64,92]
              callee: MemberExpression[64,77]
                object: Identifier[64,70] name="Object"
                property: Identifier[71,77] name="values"
              arguments: MemberExpression[78,91]
                object: MemberExpression[78,85]
                  object: Identifier[78,82] name="edge"
                  property: Identifier[83,85] name="to"
                property: Identifier[86,91] name="edges"
            property: Identifier[93,99] name="length"
```

## prints {"mode":"beautify"}: code

```
if (something) {
  const otherBrandsWithThisAdjacencyCount123 =
    Object.values(edge.to.edges).length;
}
```

## prints {"mode":"minify"}: code

```
if(something){const otherBrandsWithThisAdjacencyCount123=Object.values(edge.to.edges).length}
```

## prints {"mode":"copy"}: code

```
if (something) {
  const otherBrandsWithThisAdjacencyCount123 = Object.values(edge.to.edges).length
}

```
