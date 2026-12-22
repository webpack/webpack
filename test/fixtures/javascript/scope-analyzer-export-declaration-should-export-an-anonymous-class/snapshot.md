## tokenizes: tokens

```
export[0,6] default[7,14] class[15,20] extends[21,28] name[29,33] {[34,35] }[35,36] ;[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,36]
    declaration: ClassDeclaration[15,36]
      superClass: Identifier[29,33] name="Base"
      body: ClassBody[34,36]
  body[1]: EmptyStatement[36,37]
```

## prints {"mode":"beautify"}: code

```
export default class extends Base {}
```

## prints {"mode":"minify"}: code

```
export default class extends Base{}
```

## prints {"mode":"copy"}: code

```
export default class extends Base {};
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 class ClassDeclaration@15
free: Base 29#2
```
