## tokenizes: tokens

```
new[0,3] .[3,4] name[4,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: MetaProperty[0,7]
      meta: Identifier[0,3] name="new"
      property: Identifier[4,7] name="foo"
```

## parses: errors

```
warning[4,7]:unsupported-meta-property warning[0,3]:unexpected-new-target
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The only valid meta property for new is 'new.target' (1:4)
```
