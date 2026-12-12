## tokenizes: tokens

```
class[0,5] name[6,15] {[16,17] ;[18,19] }[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ClassDeclaration[0,21]
    id: Identifier[6,15] name="Semicolon"
    body: ClassBody[16,21]
```

## prints {"mode":"beautify"}: code

```
class Semicolon {}
```

## prints {"mode":"minify"}: code

```
class Semicolon{}
```

## prints {"mode":"copy"}: code

```
class Semicolon { ; }
```
