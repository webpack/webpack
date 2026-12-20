## tokenizes: tokens

```
export[0,6] class[7,12] name[13,16] {[17,18] }[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExportNamedDeclaration[0,19]
    declaration: ClassDeclaration[7,19]
      id: Identifier[13,16] name="Foo"
      body: ClassBody[17,19]
```

## prints {"mode":"beautify"}: code

```
export class Foo {}
```

## prints {"mode":"minify"}: code

```
export class Foo{}
```

## prints {"mode":"copy"}: code

```
export class Foo {}

```
