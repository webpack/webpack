## tokenizes: tokens

```
export[0,6] default[7,14] class[15,20] name[21,24] {[24,25] comment[26,30|28,28|26,28]/* }[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExportDefaultDeclaration[0,32]
    declaration: ClassDeclaration[15,32]
      id: Identifier[21,24] name="Foo"
      body: ClassBody[24,32]
```

## prints {"mode":"beautify"}: code

```
export default class Foo {}
```

## prints {"mode":"minify"}: code

```
export default class Foo{}
```

## prints {"mode":"copy"}: code

```
export default class Foo{
/**/
}

```
