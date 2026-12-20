## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] name[9,11] name[12,14] [[15,16] ][16,17] )[17,18] {[19,20] }[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ForOfStatement[0,21]
    left: VariableDeclaration[5,11] kind="let"
      declarations: VariableDeclarator[9,11]
        id: Identifier[9,11] name="of"
    right: ArrayExpression[15,17]
    body: BlockStatement[19,21]
```

## prints {"mode":"beautify"}: code

```
for (let of of []) {}
```

## prints {"mode":"minify"}: code

```
for(let of of[]){}
```

## prints {"mode":"copy"}: code

```
for (let
of of []) {}
```
