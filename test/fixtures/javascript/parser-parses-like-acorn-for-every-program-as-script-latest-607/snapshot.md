## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] new[15,18] .[18,19] name[19,30]="target" }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,32]
      body: ExpressionStatement[15,30]
        expression: MetaProperty[15,30]
          meta: Identifier[15,18] name="new"
          property: Identifier[19,30] name="target"
```

## parses: errors

```
warning[15,18]:unsupported-meta-property
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'new.target' must not contain escaped characters (1:15)
```
