## blanks: errors

```
error[0,6]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,30] sourceType="module"
  body: ExportNamedDeclaration[0,29] exportKind="value"
    declaration: TSEnumDeclaration[7,29]
      id: Identifier[12,21] name="Direction"
      body: TSEnumBody[22,29]
        members: TSEnumMember[25,27]
          id: Identifier[25,27] name="Up"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
export enum Direction {
  Up,
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
export enum Direction{Up}
```
