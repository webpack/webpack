## tokenizes: tokens

```
export[0,6] class[7,12] name[13,14] {[14,15] }[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExportNamedDeclaration[0,16]
    declaration: ClassDeclaration[7,16]
      id: Identifier[13,14] name="Q"
      body: ClassBody[14,16]
```

## prints {"mode":"beautify"}: code

```
export class Q {}
```

## prints {"mode":"minify"}: code

```
export class Q{}
```

## prints {"mode":"copy"}: code

```
export class Q{}
```
