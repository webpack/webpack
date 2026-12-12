## tokenizes: tokens

```
export[0,6] class[7,12] name[13,14] {[14,15] privateId[15,17|16,17]="a" ([17,18] )[18,19] {[19,20] }[20,21] }[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExportNamedDeclaration[0,22]
    declaration: ClassDeclaration[7,22]
      id: Identifier[13,14] name="C"
      body: ClassBody[14,22]
        body: MethodDefinition[15,21] kind="method"
          key: PrivateIdentifier[15,17] name="a"
          value: FunctionExpression[17,21]
            body: BlockStatement[19,21]
```

## prints {"mode":"beautify"}: code

```
export class C {
  #a() {}
}
```

## prints {"mode":"minify"}: code

```
export class C{#a(){}}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export class C{}
```

## prints {"mode":"copy"}: code

```
export class C{#a(){}}
```
