## tokenizes: tokens

```
export[0,6] class[7,12] name[13,14] {[15,16] }[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExportNamedDeclaration[0,17]
    declaration: ClassDeclaration[7,17]
      id: Identifier[13,14] name="A"
      body: ClassBody[15,17]
```

## prints {"mode":"beautify"}: code

```
export class A {}
```

## prints {"mode":"minify"}: code

```
export class A{}
```

## prints {"mode":"copy"}: code

```
export class A {}

```
