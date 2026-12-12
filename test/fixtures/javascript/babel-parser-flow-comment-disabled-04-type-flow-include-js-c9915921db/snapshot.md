## tokenizes: tokens

```
class[0,5] name[6,13] {[14,15] comment[18,49|20,47|18,20]/* comment[52,88|54,86|52,54]/* }[89,90] end=91
```

## parses: tree

```
Program[0,91] sourceType="module"
  body: ClassDeclaration[0,90]
    id: Identifier[6,13] name="MyClass"
    body: ClassBody[14,90]
```

## prints {"mode":"beautify"}: code

```
class MyClass {}
```

## prints {"mode":"minify"}: code

```
class MyClass{}
```

## prints {"mode":"copy"}: code

```
class MyClass {
  /*flow-include prop: string; */
  /*      flow-include foo: number; */
}

```
