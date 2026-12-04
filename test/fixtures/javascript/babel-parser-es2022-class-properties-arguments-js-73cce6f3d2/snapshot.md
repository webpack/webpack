## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] )[12,13] {[14,15] class[18,23] name[24,25] {[26,27] name[32,35] =[36,37] name[38,47] ;[47,48] }[51,52] }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: FunctionDeclaration[0,54]
    id: Identifier[9,11] name="fn"
    body: BlockStatement[14,54]
      body: ClassDeclaration[18,52]
        id: Identifier[24,25] name="A"
        body: ClassBody[26,52]
          body: PropertyDefinition[32,48]
            key: Identifier[32,35] name="foo"
            value: Identifier[38,47] name="arguments"
```

## parses: errors

```
warning[38,47]:arguments-in-class
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'arguments' in class field initializer (3:10)
```
