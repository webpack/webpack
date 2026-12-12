## tokenizes: tokens

```
class[0,5] name[6,13] {[14,15] comment[18,55|20,53|18,20]/* comment[62,97|64,95|62,64]/* }[98,99] end=100
```

## parses: tree

```
Program[0,100] sourceType="module"
  body: ClassDeclaration[0,99]
    id: Identifier[6,13] name="MyClass"
    body: ClassBody[14,99]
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
  /*      flow-include prop: string; */
      /*   flow-include prop2: number; */
}

```
