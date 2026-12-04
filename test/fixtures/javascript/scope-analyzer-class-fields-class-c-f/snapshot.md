## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] }[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ClassDeclaration[0,13]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,13]
      body: PropertyDefinition[10,11]
        key: Identifier[10,11] name="f"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
class C{f}
```
