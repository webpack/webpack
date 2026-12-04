## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] )[12,13] {[14,15] class[18,23] name[24,25] {[26,27] name[32,35] =[36,37] ([38,39] )[39,40] =>[41,43] name[44,53] ;[53,54] }[57,58] }[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body: FunctionDeclaration[0,60]
    id: Identifier[9,11] name="fn"
    body: BlockStatement[14,60]
      body: ClassDeclaration[18,58]
        id: Identifier[24,25] name="A"
        body: ClassBody[26,58]
          body: PropertyDefinition[32,54]
            key: Identifier[32,35] name="foo"
            value: ArrowFunctionExpression[38,53] expression
              body: Identifier[44,53] name="arguments"
```

## parses: errors

```
warning[44,53]:arguments-in-class
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'arguments' in class field initializer (3:16)
```
