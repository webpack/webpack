## tokenizes: tokens

```
new[0,3] .[3,4] name[4,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: MetaProperty[0,10]
      meta: Identifier[0,3] name="new"
      property: Identifier[4,10] name="target"
```

## parses: errors

```
warning[0,3]:unexpected-new-target
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'new.target' can only be used in functions and class static block (1:0)
```

## parses {"entry":"parseProgram","options":{"sourceType":"script"}}: tree

```
Program[0,10] sourceType="script"
  body: ExpressionStatement[0,10]
    expression: MetaProperty[0,10]
      meta: Identifier[0,3] name="new"
      property: Identifier[4,10] name="target"
```

## parses {"entry":"parseProgram","options":{"sourceType":"script"}}: errors

```
warning[0,3]:unexpected-new-target
```
