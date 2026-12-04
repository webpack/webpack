## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] new[17,20] .[20,21] name[21,25] }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: FunctionDeclaration[0,27]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,27]
      body: ExpressionStatement[17,25]
        expression: MetaProperty[17,25]
          meta: Identifier[17,20] name="new"
          property: Identifier[21,25] name="prop"
```

## parses: errors

```
warning[21,25]:unsupported-meta-property
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The only valid meta property for new is 'new.target' (2:6)
```
