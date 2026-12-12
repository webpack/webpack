## tokenizes: tokens

```
class[0,5] name[6,13] {[14,15] comment[18,39|20,37|18,20]/* comment[42,66|44,64|42,44]/* }[67,68] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body: ClassDeclaration[0,68]
    id: Identifier[6,13] name="MyClass"
    body: ClassBody[14,68]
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
  /*:: prop: string; */
  /*    :: foo: number; */
}

```
