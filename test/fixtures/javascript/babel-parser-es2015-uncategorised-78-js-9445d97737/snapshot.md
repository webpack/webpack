## tokenizes: tokens

```
export[0,6] class[7,12] name[13,18] {[19,20] }[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExportNamedDeclaration[0,21]
    declaration: ClassDeclaration[7,21]
      id: Identifier[13,18] name="Class"
      body: ClassBody[19,21]
```

## prints {"mode":"beautify"}: code

```
export class Class {}
```

## prints {"mode":"minify"}: code

```
export class Class{}
```
