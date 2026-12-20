## tokenizes: tokens

```
export[0,6] class[7,12] name[13,14] {[14,15] comment[15,26|17,24|15,17]/* privateId[26,28|27,28]="a" ([28,29] )[29,30] {[30,31] }[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExportNamedDeclaration[0,33]
    declaration: ClassDeclaration[7,33]
      id: Identifier[13,14] name="C"
      body: ClassBody[14,33]
        body: MethodDefinition[26,32] kind="method"
          key: PrivateIdentifier[26,28] name="a"
          value: FunctionExpression[28,32]
            body: BlockStatement[30,32]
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
export class C{/*! keep */#a(){}}
```

## prints {"mode":"copy"}: code

```
export class C{/*! keep */#a(){}}
```
