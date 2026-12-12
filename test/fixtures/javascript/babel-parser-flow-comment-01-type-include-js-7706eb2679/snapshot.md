## tokenizes: tokens

```
class[0,5] name[6,13] {[14,15] comment[18,42|20,40|18,20]/* comment[47,72|49,70|47,49]/* }[73,74] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body: ClassDeclaration[0,74]
    id: Identifier[6,13] name="MyClass"
    body: ClassBody[14,74]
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
  /*   :: prop: string; */
    /*   :: prop2: number; */
}

```
