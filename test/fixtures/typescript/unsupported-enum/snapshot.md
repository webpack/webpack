## blanks: errors

```
error[0,4]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,28] sourceType="module"
  body: TSEnumDeclaration[0,27]
    id: Identifier[5,10] name="Color"
    body: TSEnumBody[11,27]
      members[0]: TSEnumMember[14,17]
        id: Identifier[14,17] name="Red"
      members[1]: TSEnumMember[20,25]
        id: Identifier[20,25] name="Green"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
enum Color {
  Red,
  Green,
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
enum Color{Red,Green}
```
