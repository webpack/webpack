## tokenizes: tokens

```
export[0,6] default[7,14] class[15,20] name[21,22] extends[23,30] name[31,32] {[33,34] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExportDefaultDeclaration[0,35]
    declaration: ClassDeclaration[15,35]
      id: Identifier[21,22] name="A"
      superClass: Identifier[31,32] name="B"
      body: ClassBody[33,35]
```

## prints {"mode":"beautify"}: code

```
export default class A extends B {}
```

## prints {"mode":"minify"}: code

```
export default class A extends B{}
```
