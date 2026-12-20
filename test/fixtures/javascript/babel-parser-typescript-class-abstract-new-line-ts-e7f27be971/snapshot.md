## tokenizes: tokens

```
name[0,8] class[9,14] name[15,16] {[17,18] }[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: Identifier[0,8] name="abstract"
  body[1]: ClassDeclaration[9,19]
    id: Identifier[15,16] name="B"
    body: ClassBody[17,19]
```

## prints {"mode":"beautify"}: code

```
abstract;
class B {}
```

## prints {"mode":"minify"}: code

```
abstract;class B{}
```

## prints {"mode":"copy"}: code

```
abstract
class B {}

```
