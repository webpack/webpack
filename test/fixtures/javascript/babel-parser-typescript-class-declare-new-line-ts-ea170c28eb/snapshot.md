## tokenizes: tokens

```
name[0,7] class[8,13] name[14,15] {[16,17] }[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: Identifier[0,7] name="declare"
  body[1]: ClassDeclaration[8,18]
    id: Identifier[14,15] name="B"
    body: ClassBody[16,18]
```

## prints {"mode":"beautify"}: code

```
declare;
class B {}
```

## prints {"mode":"minify"}: code

```
declare;class B{}
```

## prints {"mode":"copy"}: code

```
declare
class B {}

```
