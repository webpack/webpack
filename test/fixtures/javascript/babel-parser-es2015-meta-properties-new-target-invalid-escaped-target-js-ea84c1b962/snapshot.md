## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] new[15,18] .[18,19] name[19,30]="target" ;[30,31] }[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,33]
      body: ExpressionStatement[15,31]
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
