## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,13] ;[13,14] name[15,18] ;[18,19] }[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ClassDeclaration[0,21]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,21]
      body[0]: PropertyDefinition[10,14]
        key: Identifier[10,13] name="get"
      body[1]: PropertyDefinition[15,19]
        key: Identifier[15,18] name="set"
```

## prints {"mode":"beautify"}: code

```
class A {
  get;
  set;
}
```

## prints {"mode":"minify"}: code

```
class A{get;set}
```

## prints {"mode":"copy"}: code

```
class A { get; set; }
```
