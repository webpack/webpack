## blanks: errors

```
error[0,5]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,27] sourceType="module"
  body: TSEnumDeclaration[0,26] const
    id: Identifier[11,15] name="Flag"
    body: TSEnumBody[16,26]
      members: TSEnumMember[19,24]
        id: Identifier[19,20] name="A"
        initializer: Literal[23,24] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const enum Flag {
  A = 1,
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
const enum Flag{A=1}
```
