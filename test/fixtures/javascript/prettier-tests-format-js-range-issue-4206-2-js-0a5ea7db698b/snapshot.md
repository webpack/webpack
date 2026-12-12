## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] name[24,27] ([27,28] )[28,29] {[29,30] comment[31,35|33,33|31,33]/* }[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ExportDefaultDeclaration[0,37]
    declaration: FunctionDeclaration[15,37]
      id: Identifier[24,27] name="Foo"
      body: BlockStatement[29,37]
```

## prints {"mode":"beautify"}: code

```
export default function Foo() {}
```

## prints {"mode":"minify"}: code

```
export default function Foo(){}
```

## prints {"mode":"copy"}: code

```
export default function Foo(){
/**/
}

```
